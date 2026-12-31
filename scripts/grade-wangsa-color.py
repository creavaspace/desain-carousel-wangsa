#!/usr/bin/env python3
"""
WANGSA Cinematic Color Grading CLI
Menyamakan pencahayaan, white balance, dan mood film dokumenter untuk foto dari kamera apa pun
(indoor/grup maupun outdoor/lapangan) agar seragam dalam Brand Kit WANGSA.

Pemakaian:
  python3 scripts/grade-wangsa-color.py input.jpg output.jpg
  python3 scripts/grade-wangsa-color.py input.png output.jpg --grain 0.018 --no-vignette
"""

import argparse
import os
import sys
import numpy as np
from PIL import Image, ImageFilter, ImageOps


def rgb_to_hsv(arr: np.ndarray):
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    maxc = np.max(arr, axis=-1)
    minc = np.min(arr, axis=-1)
    v = maxc
    deltac = maxc - minc
    s = np.where(maxc > 1e-6, deltac / np.maximum(maxc, 1e-6), 0.0)
    h = np.zeros_like(maxc)
    mask = deltac > 1e-6
    rm = mask & (maxc == r)
    gm = mask & (maxc == g)
    bm = mask & (maxc == b)
    h[rm] = ((g[rm] - b[rm]) / deltac[rm]) % 6.0
    h[gm] = ((b[gm] - r[gm]) / deltac[gm]) + 2.0
    h[bm] = ((r[bm] - g[bm]) / deltac[bm]) + 4.0
    h = (h / 6.0) % 1.0
    return h, s, v


def hsv_to_rgb(h: np.ndarray, s: np.ndarray, v: np.ndarray):
    h6 = (h % 1.0) * 6.0
    i = np.floor(h6).astype(np.int32)
    f = h6 - i
    p = v * (1.0 - s)
    q = v * (1.0 - f * s)
    t = v * (1.0 - (1.0 - f) * s)
    i = i % 6
    out = np.zeros(h.shape + (3,), dtype=np.float32)
    m0 = i == 0; out[m0] = np.stack([v[m0], t[m0], p[m0]], axis=-1)
    m1 = i == 1; out[m1] = np.stack([q[m1], v[m1], p[m1]], axis=-1)
    m2 = i == 2; out[m2] = np.stack([p[m2], v[m2], t[m2]], axis=-1)
    m3 = i == 3; out[m3] = np.stack([p[m3], q[m3], v[m3]], axis=-1)
    m4 = i == 4; out[m4] = np.stack([t[m4], p[m4], v[m4]], axis=-1)
    m5 = i == 5; out[m5] = np.stack([v[m5], p[m5], q[m5]], axis=-1)
    return out


def smooth_hue_mask(h: np.ndarray, center_deg: float, width_deg: float):
    c = center_deg / 360.0
    w = width_deg / 360.0
    d = np.abs(((h - c + 0.5) % 1.0) - 0.5)
    return np.clip(1.0 - (d / w) ** 2, 0.0, 1.0)


def auto_white_balance(arr: np.ndarray, strength: float = 0.55) -> np.ndarray:
    """Gentle neutral-midtone white balance to remove indoor yellow/green or phone casts."""
    lum = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
    maxc = np.max(arr, axis=-1)
    minc = np.min(arr, axis=-1)
    sat = np.where(maxc > 1e-6, (maxc - minc) / np.maximum(maxc, 1e-6), 0.0)
    neutral_mask = (lum > 0.18) & (lum < 0.88) & (sat < 0.28)
    if np.count_nonzero(neutral_mask) < 200:
        neutral_mask = (lum > 0.12) & (lum < 0.92)
    means = arr[neutral_mask].mean(axis=0)
    gray = float(np.mean(means))
    gains = np.clip(gray / np.maximum(means, 1e-4), 0.84, 1.18)
    blended = 1.0 + strength * (gains - 1.0)
    return np.clip(arr * blended[None, None, :], 0.0, 1.0)


def normalize_exposure(arr: np.ndarray) -> np.ndarray:
    """Normalize exposure and lift crushed shadows gently across different cameras."""
    lum = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
    p2, p50, p98 = np.percentile(lum, [2, 50, 98])
    if p98 - p2 > 0.15:
        lo = max(0.0, p2 - 0.02)
        hi = min(1.0, p98 + 0.03)
        arr = np.clip((arr - lo) / max(hi - lo, 0.25), 0.0, 1.0)
    # Gentle midtone target (~0.46)
    lum2 = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
    med = float(np.median(lum2))
    if 0.18 < med < 0.78:
        target = 0.46
        gamma = np.clip(np.log(target) / np.log(max(med, 1e-3)), 0.82, 1.22)
        gamma = 1.0 + 0.55 * (gamma - 1.0)
        arr = np.power(np.clip(arr, 0.0, 1.0), gamma)
    return arr


def apply_wangsa_cinematic_grade(
    img_pil: Image.Image,
    add_vignette: bool = True,
    grain_strength: float = 0.018,
    seed: int = 20261112,
) -> Image.Image:
    img_rgb = ImageOps.exif_transpose(img_pil).convert("RGB")
    arr = np.asarray(img_rgb, dtype=np.float32) / 255.0
    H, W, _ = arr.shape

    # 1. Cross-camera white balance & exposure normalization
    arr = auto_white_balance(arr, strength=0.55)
    arr = normalize_exposure(arr)

    # 2. Local micro-contrast / editorial clarity
    blur_radius = max(8, int(min(H, W) * 0.016))
    blur_mid = (
        np.asarray(
            Image.fromarray((arr * 255.0).astype(np.uint8)).filter(
                ImageFilter.GaussianBlur(radius=blur_radius)
            ),
            dtype=np.float32,
        )
        / 255.0
    )
    detail = arr - blur_mid
    arr = np.clip(arr + detail * 0.20, 0.0, 1.0)

    # 3. Selective HSL sculpting with natural skin protection
    h, s, v = rgb_to_hsv(arr)

    # Skin protection mask (hue ~8-38 deg, moderate saturation & luminance)
    m_skin = (
        smooth_hue_mask(h, 22.0, 18.0)
        * np.clip((s - 0.10) / 0.18, 0.0, 1.0)
        * np.clip(1.0 - (s - 0.58) / 0.25, 0.0, 1.0)
        * np.clip((v - 0.18) / 0.25, 0.0, 1.0)
    )

    # Tame oversaturated phone/foliage greens -> earthy slate-pine
    m_green = smooth_hue_mask(h, 134.0, 44.0) * np.clip((s - 0.08) / 0.25, 0.0, 1.0) * (1.0 - m_skin)
    h = (h + (14.0 / 360.0) * m_green) % 1.0
    s = s * (1.0 - 0.44 * m_green)
    v = v * (1.0 - 0.12 * m_green)

    # Rich rust/crimson depth (attenuated on skin)
    m_rust = smooth_hue_mask(h, 4.0, 22.0) * np.clip((s - 0.14) / 0.25, 0.0, 1.0) * (1.0 - m_skin)
    s = np.clip(s * (1.0 + 0.10 * m_rust), 0.0, 1.0)

    # Warm amber-ochre refinement on yellows (attenuated on skin)
    m_yellow = smooth_hue_mask(h, 48.0, 18.0) * np.clip((s - 0.20) / 0.25, 0.0, 1.0) * (1.0 - m_skin)
    h = (h - (4.0 / 360.0) * m_yellow) % 1.0
    s = np.clip(s * (1.0 - 0.08 * m_yellow), 0.0, 1.0)

    # Global editorial restraint (keep skin slightly warmer/natural)
    s = s * (0.86 + 0.08 * m_skin)
    arr = hsv_to_rgb(h, np.clip(s, 0.0, 1.0), np.clip(v, 0.0, 1.0))

    # 4. Filmic S-curve + rolled highlights + velvety film blacks
    x = np.clip(arr, 0.0, 1.0)
    s_curve = x * x * (3.0 - 2.0 * x)
    arr = 0.62 * x + 0.38 * s_curve
    arr = np.where(arr > 0.84, 0.84 + (arr - 0.84) * 0.58, arr)
    arr = 0.028 + arr * 0.948

    # 5. Cinematic split-toning (slate-teal shadows, subtle warm highlights; attenuated on skin)
    lum2 = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
    shadow_w = (np.clip(1.0 - lum2 / 0.50, 0.0, 1.0) ** 1.5) * (1.0 - 0.65 * m_skin)
    high_w = (np.clip((lum2 - 0.50) / 0.50, 0.0, 1.0) ** 1.3) * (1.0 - 0.35 * m_skin)
    arr[..., 0] += (-0.020 * shadow_w) + (0.013 * high_w)
    arr[..., 1] += ( 0.002 * shadow_w) + (0.006 * high_w)
    arr[..., 2] += ( 0.022 * shadow_w) + (-0.010 * high_w)
    arr = np.clip(arr, 0.0, 1.0)

    # 6. Subtle natural lens vignette
    if add_vignette:
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        nx = (xx - W * 0.5) / (W * 0.56)
        ny = (yy - H * 0.5) / (H * 0.56)
        r2 = nx * nx + ny * ny
        vig = 1.0 - 0.24 * np.clip((r2 - 0.48) / 1.15, 0.0, 1.0) ** 1.4
        arr *= vig[..., None]

    # 7. Fine 35mm documentary film grain
    if grain_strength > 0:
        rng = np.random.default_rng(seed)
        lum3 = 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]
        grain_env = np.clip(4.0 * lum3 * (1.0 - lum3), 0.25, 1.0)
        mono_grain = rng.normal(0.0, grain_strength, size=(H, W, 1)).astype(np.float32)
        chroma_grain = rng.normal(0.0, grain_strength * 0.20, size=(H, W, 3)).astype(np.float32)
        arr = np.clip(arr + (mono_grain + chroma_grain) * grain_env[..., None], 0.0, 1.0)

    out = Image.fromarray((arr * 255.0 + 0.5).astype(np.uint8), mode="RGB")
    out = out.filter(ImageFilter.UnsharpMask(radius=1.0, percent=50, threshold=3))
    return out


def main():
    parser = argparse.ArgumentParser(
        description="WANGSA Cinematic Color Grading — samakan tone foto dari kamera apa pun."
    )
    parser.add_argument("input", help="Path foto sumber (.jpg/.png/.webp)")
    parser.add_argument("output", help="Path foto hasil (.jpg/.png)")
    parser.add_argument("--no-vignette", action="store_true", help="Matikan vinyet tipis")
    parser.add_argument("--grain", type=float, default=0.018, help="Kekuatan grain 35mm (default: 0.018)")
    parser.add_argument("--quality", type=int, default=94, help="Kualitas JPEG (default: 94)")
    args = parser.parse_args()

    if not os.path.exists(args.input):
        print(f"Error: file tidak ditemukan: {args.input}", file=sys.stderr)
        sys.exit(1)

    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    img = Image.open(args.input)
    graded = apply_wangsa_cinematic_grade(
        img,
        add_vignette=not args.no_vignette,
        grain_strength=args.grain,
    )
    ext = os.path.splitext(args.output)[1].lower()
    if ext in (".jpg", ".jpeg"):
        graded.save(args.output, quality=args.quality, subsampling=0)
    else:
        graded.save(args.output)
    print(f"OK: {args.input} -> {args.output} ({graded.size[0]}x{graded.size[1]})")


if __name__ == "__main__":
    main()

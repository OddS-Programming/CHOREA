"""Build the application icon (assets/app.ico) and web favicon from the source art.

The icon is a white winged ophanim pentacle with a blood-red eye on a pure
black field. The detailed art (assets/icon.png) is used for 64 px and larger;
the 16-48 px frames use a simplified high-contrast variant (assets/icon-small.png)
so the pentacle stays legible in the taskbar and title bar.
"""

from __future__ import annotations

import io
import struct
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
DETAIL = ROOT / "assets" / "icon.png"
SMALL = ROOT / "assets" / "icon-small.png"
OUT = ROOT / "assets" / "app.ico"
FAVICON = ROOT / "src" / "choreia" / "web" / "favicon.ico"
SIZES = (16, 24, 32, 48, 64, 128, 256)
SMALL_MAX = 48
CORNER_RADIUS = 0.205  # fraction of the tile side; matches the Liquid Stage rounded tile


def rounded_mask(size: int) -> Image.Image:
    """Antialiased rounded-square alpha mask, supersampled 4x."""
    ss = 4
    big = Image.new("L", (size * ss, size * ss), 0)
    ImageDraw.Draw(big).rounded_rectangle(
        (0, 0, size * ss - 1, size * ss - 1),
        radius=int(round(size * ss * CORNER_RADIUS)),
        fill=255,
    )
    return big.resize((size, size), Image.LANCZOS)


def frame(detailed: Image.Image, small: Image.Image, size: int) -> Image.Image:
    src = small if size <= SMALL_MAX else detailed
    rgb = src.resize((size, size), Image.LANCZOS).convert("RGB")
    out = rgb.convert("RGBA")
    out.putalpha(rounded_mask(size))
    return out


def write_ico(path: Path, frames: list[tuple[int, Image.Image]]) -> None:
    """Write a multi-size ICO with PNG-compressed frames (16-256 px)."""
    frames = sorted(frames, key=lambda item: item[0])
    header = struct.pack("<HHH", 0, 1, len(frames))
    entries = bytearray()
    blobs = bytearray()
    offset = 6 + 16 * len(frames)
    for size, image in frames:
        buf = io.BytesIO()
        image.save(buf, format="PNG", optimize=True)
        data = buf.getvalue()
        dim = 0 if size == 256 else size  # 0 means 256 in the ICO directory
        entries += struct.pack("<BBBBHHII", dim, dim, 0, 0, 1, 32, len(data), offset + len(blobs))
        blobs += data
    path.write_bytes(header + bytes(entries) + bytes(blobs))


def main() -> None:
    detailed = Image.open(DETAIL).convert("RGB")
    small = Image.open(SMALL).convert("RGB")
    frames = [(size, frame(detailed, small, size)) for size in SIZES]
    for path in (OUT, FAVICON):
        path.parent.mkdir(parents=True, exist_ok=True)
        write_ico(path, frames)
        print(f"{path} ({path.stat().st_size} bytes, {len(frames)} sizes)")


if __name__ == "__main__":
    main()

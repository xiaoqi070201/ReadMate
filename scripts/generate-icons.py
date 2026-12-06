"""生成 ReadMate 的应用图标（扩展 + PWA）。

用法：python scripts/generate-icons.py
依赖：Pillow。图标已随仓库提交，正常开发不需要重新生成。
"""

from __future__ import annotations

import os

from PIL import Image, ImageDraw, ImageFont

TEAL = (15, 107, 92, 255)
WHITE = (255, 255, 255, 255)

FONT_CANDIDATES = [
    r"C:\Windows\Fonts\arialbd.ttf",
    r"C:\Windows\Fonts\segoeuib.ttf",
    r"C:\Windows\Fonts\georgiab.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except OSError:
                continue
    return ImageFont.load_default()


def render(size: int) -> Image.Image:
    scale = 4
    canvas = size * scale
    image = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle(
        [0, 0, canvas - 1, canvas - 1],
        radius=int(canvas * 0.22),
        fill=TEAL,
    )

    font = load_font(int(canvas * 0.62))
    box = draw.textbbox((0, 0), "R", font=font)
    width = box[2] - box[0]
    height = box[3] - box[1]
    draw.text(
        ((canvas - width) / 2 - box[0], (canvas - height) / 2 - box[1] - canvas * 0.02),
        "R",
        font=font,
        fill=WHITE,
    )
    return image.resize((size, size), Image.LANCZOS)


def main() -> None:
    targets = [
        ("extension/icons/icon16.png", 16),
        ("extension/icons/icon48.png", 48),
        ("extension/icons/icon128.png", 128),
    ]
    for path, size in targets:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        render(size).save(path)
        print("wrote", path)


if __name__ == "__main__":
    main()

"""Render individual certificate pages for the portfolio gallery."""

from pathlib import Path

import fitz
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PDF = ROOT / "public" / "documents" / "certificates.pdf"
OUT = ROOT / "public" / "certificates"
# These scans are stored sideways. Rotate them so the preview is readable.
ROTATE_CCW = {14, 16, 17, 18, 19}

NAMES = {
    1: "hackerrank-python-basic",
    2: "hackerrank-css-basic",
    3: "iste-student-membership",
    4: "tata-strive-cybersecurity",
    5: "microsoft-learn-intro-ai",
    6: "stanford-supervised-ml",
    7: "knime-4-ml-workshop",
    8: "simplilearn-github-basics",
    9: "stanford-advanced-learning",
    10: "tata-forage-genai-analytics",
    11: "simplilearn-prompt-engineering",
    12: "geeksforgeeks-javascript",
    13: "google-ai-agents",
    14: "pixelize-debug-or-die",
    15: "stanford-unsupervised-learning",
    16: "pixelize-act-it-out",
    17: "code-o-clock",
    18: "genius-python",
    19: "genius-data-entry",
    20: "genai-exchange-hackathon",
    21: "kaggle-pandas",
    22: "kaggle-intro-ml",
    23: "tata-forage-data-visualisation",
    24: "ibm-ml-capstone",
}


def to_rgb(image):
    if image.mode == "RGB":
        return image
    background = Image.new("RGB", image.size, (255, 255, 255))
    if image.mode in ("RGBA", "LA") or (image.mode == "P" and "transparency" in image.info):
        rgba = image.convert("RGBA")
        background.paste(rgba, mask=rgba.split()[-1])
        return background
    return image.convert("RGB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    document = fitz.open(PDF)
    for index, page in enumerate(document, start=1):
        pixmap = page.get_pixmap(matrix=fitz.Matrix(1.8, 1.8), alpha=False)
        image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
        if index in ROTATE_CCW:
            image = image.rotate(90, expand=True)
        image = to_rgb(image)
        longest = max(image.size)
        if longest > 1600:
            scale = 1600 / longest
            image = image.resize(
                (round(image.width * scale), round(image.height * scale)),
                Image.Resampling.LANCZOS,
            )
        destination = OUT / f"{NAMES[index]}.jpg"
        image.save(destination, format="JPEG", quality=82, optimize=True)
        print(f"{destination.name} {image.size[0]}x{image.size[1]} {destination.stat().st_size}")


if __name__ == "__main__":
    main()

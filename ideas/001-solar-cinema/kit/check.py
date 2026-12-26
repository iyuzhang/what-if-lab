"""Checks each cell of the PDF artwork against the three source drawings."""

from io import BytesIO
from pathlib import Path
from subprocess import run

HERE = Path(__file__).resolve().parent
COLUMNS, ROWS = 44, 72
GAP = 3.0
SAMPLES = 65


def main():
    drawings = read_drawings()
    for dpi in (300, 600):
        get_pixel = rasterize(dpi)
        for light in ("parallel", "lamp"):
            errors = measure(get_pixel, drawings, light, GAP)
            print(f"{dpi} dpi | {light:8} | incorrect cells per view: {errors}")
            if any(errors):
                raise SystemExit("A reference frame did not match.")
        control = measure(get_pixel, drawings, "parallel", 0)
        print(f"{dpi} dpi | zero gap | incorrect cells per view: {control}")
        if control[0] == 0 or control[2] == 0 or control[1] != 0:
            raise SystemExit("Expected only the centre frame to match at zero gap.")
    print("Passed. The test covers geometry, not measured optical contrast.")


def read_drawings():
    parts = (HERE / "whale.txt").read_text(encoding="ascii").strip().split("\n\n")
    rows = [part.splitlines() for part in parts]
    if len(rows) != 3 or any(len(block) != ROWS for block in rows):
        raise ValueError("Expected three 72-row drawings.")
    if any(len(row) != COLUMNS or set(row) - set("#.") for block in rows for row in block):
        raise ValueError("Use 44 characters per row, each either # or .")
    return rows


def rasterize(dpi):
    result = run(
        ["pdftoppm", "-singlefile", "-gray", "-r", str(dpi), str(HERE / "whale-a4.pdf")],
        check=True, capture_output=True,
    )
    data = BytesIO(result.stdout)
    if data.readline().strip() != b"P5":
        raise ValueError("Expected a binary grayscale PGM from Poppler.")
    width, height = map(int, data.readline().split())
    if int(data.readline()) != 255:
        raise ValueError("Expected 8-bit samples.")
    image = data.read()
    if len(image) != width * height or abs(width * 25.4 / dpi - 210) > 0.1:
        raise ValueError("Invalid raster size or scale.")

    def pixel(x_mm, y_mm):
        return image[int(y_mm * dpi / 25.4) * width + int(x_mm * dpi / 25.4)]

    return pixel


def measure(pixel, drawings, source, gap):
    errors = [0, 0, 0]
    for idx, drawing in enumerate(drawings):
        for j, row in enumerate(drawing):
            y = 31.5 + (j + 0.5) * 1.3
            for i, expected in enumerate(row):
                x = 25.8 + (i + 0.5) * 3.6
                lit = sample_slit(pixel, x, y, idx - 1, source, gap)
                errors[idx] += lit != (expected == "#")
    return errors


def sample_slit(pixel, centre, y, side, source, gap):
    amount = 0
    aperture = 0
    for k in range(SAMPLES):
        x = centre + 0.8 * (k / (SAMPLES - 1) - 0.5)
        gate = pixel(x, y + 140)
        if not gate:
            continue
        if source == "lamp":
            a_x = x + gap * (105 + side * 600 - x) / 1500
            a_y = y + gap * (78.3 - y) / 1500
        else:
            a_x = x + side * 0.4 * gap
            a_y = y
        amount += pixel(a_x, a_y) * gate
        aperture += gate
    if aperture == 0:
        raise ValueError(f"Slit is blocked at ({centre:.2f}, {y:.2f}) mm.")
    return amount > 127.5 * aperture


if __name__ == "__main__":
    main()

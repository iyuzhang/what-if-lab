# Borrowed Daylight · Build a three-frame sun film

[What If Lab](../../README.en.md) · [Print the A4 sheet](kit/whale-a4.pdf) · [中文](BUILD.md)

**First test** — Hold the two printed layers still and move one small light. Can you read 1, 2, 3 in the upper corner of the screen? This is a proposed physical experiment. Only the geometry has been tested digitally.

## Materials

- One A4 clear transparency rated for your inkjet printer. Check the printer and film instructions for compatible stock, feed direction and coated side.
- A flat piece of translucent tracing paper, roughly 17 × 11 cm.
- Firm spacer strips about 3 mm thick, clips or tape, scissors, a ruler and white paper.
- One small light source that illuminates the entire frame, with about 1.5 m of working distance.

Use the A4 sheet linked above. The separate eleven-frame experiment uses different masks and spacing.

## Assemble

1. Print on plain paper first. Choose A4, single-sided, actual size, 100%. Turn off automatic scaling, mirroring and borderless enlargement. Both calibration bars should measure 100 mm.
2. Print on the coated side of the transparency. Wait for the ink to dry. Cut only along the middle dashed line. Keep the four registration marks on each half. Transparent gaps between black bars are already the slits.
3. Lay A on white paper and B over A. Both labels should read normally from your side. With registration marks aligned you should see 2. Hold B still. From alignment, slide A about 1.2 mm right to find 1, or 1.2 mm left to find 3.
4. Realign the marks. Put spacers around the edge to set a nominal 3 mm distance between the printed patterns. Clamp the sheets flat and parallel. Remove the white paper. Put tracing paper directly against B on the viewer's side.

```text
Light → A (three interleaved drawings) → 3 mm → B (slits) → tracing paper → viewer
```

## Run the experiment

Keep the light at the height of the image centre and move it along a line parallel to the film, 1.5 m away. Left and right are as seen by the viewer facing the screen.

| Lamp position | Expected number | Whale |
| --- | --- | --- |
| 60 cm left | 1 | Leaving the water |
| Centred | 2 | Airborne |
| 60 cm right | 3 | Diving |

Look at the tracing paper. The shadow on the desk is just an indicator of light direction. Keep your camera and exposure fixed for all three shots. As a control, remove the spacers and realign the sheets in contact. The centre frame should now dominate all three views.

If the image is faint, block stray light and check ink opacity. If frames overlap persistently, try a smaller light source and check alignment, spacing and flatness. Some overlap during transitions is expected.

## Try a sunny window

Face A toward the window. Around an equinox, orient the panel perpendicular to the local noon rays using the shadow of a short rod on the panel. Leave it in place. In the animation the three frame centres fall near 10:33, 12:00 and 13:27 **local solar time**. Clock readings will vary with location and date.

Observe only the diffusing screen. Never look at the Sun through these sheets, a slit or a camera lens. Do not concentrate sunlight. [NASA eye safety](https://science.nasa.gov/eclipses/safety/)

## Check the geometry

The slit-to-mask offset is `gap × tan(angle)`. A 3 mm gap and a shift of ±1.2 mm imply ±21.8°. Using Python 3 and Poppler's `pdftoppm`, run this from the repository root.

```sh
python3 ideas/001-solar-cinema/kit/check.py
```

The script rasterizes the actual print PDF at 300 and 600 dpi and checks all 9,504 cells against the original drawings. Both parallel rays and an ideal point lamp give zero errors at their three reference positions. At zero gap the outer views miss 458 and 484 cells. The check does not model real ink, paper scattering or ambient light.

If you try it, [share your results](https://github.com/iyuzhang/what-if-lab/issues) with the printer, transparency, spacing, light positions, readings and one thing you would change.

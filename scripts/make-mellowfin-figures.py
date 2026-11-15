"""Make the figures for the Mellowfin blog post from the game's exported files (read only).

Run with Blender in the background (it has NumPy and reads and writes PNG, nothing else is needed):

    blender --background --factory-startup --python scripts/make-mellowfin-figures.py

Reads from ../mellowfin (never writes there):
    assets/scenes/island_01/scene.json   markers, object layers, hero size by depth
    public/game/scene/island_01.png      the painting, 1670 x 942 RGBA
    public/game/scene/map.png            R = where the hero's feet may be, G = distance into the pond
    public/game/scene/objects.png        G = object id (0 = none), ids follow object_layers
    assets/heroes/fox/woodland_explorer/walk/*.png

Writes to materials/mellowfin/:
    island.png          the painting at half size, transparent around the island
    island-walk.png     the computed walkable area (green) and the pond (blue)
    island-objects.png  the objects a hero can walk behind, one colour each
    island-seeds.png    what scene.json adds to the painting: start, path seeds, pond seed, tour points
    island-tests.png    every destination the navigation test sends the hero to
    island-depth.png    the hero at three depths, three crops at full size
    island-behind.png   the hero just above the ground line of the tent (behind it)
    island-front.png    the hero just below the ground line of the tent (in front of it)
    fox-walk.png        the six side frames of the walk animation

The pictures are drawn from the exported maps and sprites, they are not screenshots of the game.
The hero is scaled with the game's rule (engine.ts heroH): the height grows linearly with y.
"""

import json
import os

import bpy
import numpy as np

GAME = r"C:\Users\MartinByalov\Documents\GitHub\mellowfin"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "materials", "mellowfin")
PAPER = np.array([233, 239, 232], dtype=np.float64)  # the figures sit on this pale colour
OBJECT_COLOURS = [(230, 80, 80), (240, 160, 40), (230, 210, 50), (90, 190, 90), (60, 190, 200), (70, 110, 230), (160, 90, 220), (230, 90, 180)]
TEST_STEP = 28  # tests/test_navigation.mjs: max(18, round(width / 60)) for a 1670 px wide painting
TEST_FIRST = 16


def load(relative):
    image = bpy.data.images.load(os.path.join(GAME, relative), check_existing=False)
    image.colorspace_settings.name = "Non-Color"
    width, height = image.size
    pixels = np.array(image.pixels[:], dtype=np.float32).reshape(height, width, 4)[::-1]
    bpy.data.images.remove(image)
    return (pixels * 255.0).round().astype(np.uint8)


def half(rgba):
    """Halve the size with a 2 x 2 average (colour weighted by alpha, so transparent edges stay clean)."""
    a = rgba.astype(np.float64)
    h, w = a.shape[0] // 2 * 2, a.shape[1] // 2 * 2
    a = a[:h, :w]
    alpha = a[..., 3:4]
    weighted = a[..., :3] * alpha
    block = lambda x: x.reshape(h // 2, 2, w // 2, 2, -1).mean(axis=(1, 3))
    a_mean = block(alpha)
    rgb = block(weighted) / np.maximum(a_mean, 1e-6)
    return np.concatenate([rgb, a_mean], axis=2).round().astype(np.uint8)


def resize(rgba, width, height):
    """Bilinear resize through Blender's image scaler."""
    src = bpy.data.images.new("resize-src", rgba.shape[1], rgba.shape[0], alpha=True)
    src.colorspace_settings.name = "Non-Color"
    src.pixels.foreach_set((rgba[::-1].astype(np.float32) / 255.0).reshape(-1))
    src.scale(width, height)
    out = np.array(src.pixels[:], dtype=np.float32).reshape(height, width, 4)[::-1]
    bpy.data.images.remove(src)
    return (out * 255.0).round().astype(np.uint8)


def over(foreground_rgb, alpha, background_rgb):
    a = alpha[..., None] / 255.0
    return foreground_rgb * a + background_rgb * (1.0 - a)


def save(rgba, name):
    height, width = rgba.shape[:2]
    image = bpy.data.images.new(name, width, height, alpha=True)
    image.colorspace_settings.name = "Non-Color"
    image.pixels.foreach_set((rgba[::-1].astype(np.float32) / 255.0).reshape(-1))
    image.update()
    path = os.path.join(OUT, name)
    image.filepath_raw = path
    image.file_format = "PNG"
    image.save()
    bpy.data.images.remove(image)
    print(name, width, height, os.path.getsize(path) // 1024, "KB")


def dimmed(painting):
    """The painting dimmed over the paper colour (opaque RGB, float)."""
    base = over(painting[..., :3].astype(np.float64), painting[..., 3].astype(np.float64), PAPER)
    return base * 0.62 + PAPER * 0.38


def opaque(rgb):
    return np.concatenate([np.clip(rgb, 0, 255), np.full(rgb.shape[:2] + (1,), 255.0)], axis=2).round().astype(np.uint8)


def figure(painting, tint, strength, amount):
    out = dimmed(painting) * (1.0 - amount[..., None] * strength) + tint * (amount[..., None] * strength)
    return opaque(out)


def disk(image, cx, cy, radius, colour, ring=None):
    h, w = image.shape[:2]
    y, x = np.ogrid[:h, :w]
    distance = (x - cx) ** 2 + (y - cy) ** 2
    if ring is not None:
        image[distance <= (radius + ring) ** 2] = (255, 255, 255)
    image[distance <= radius**2] = colour


def hero_height(y, scene):
    (y0, y1), (h0, h1) = scene["hero_height"]["y"], scene["hero_height"]["px"]
    return h0 + (h1 - h0) * (y - y0) / (y1 - y0)


def hero_sprite(name):
    """The sprite cut to its visible pixels, with its feet point (the pivot of frames.json) inside it."""
    frame = load(f"assets/heroes/fox/woodland_explorer/walk/{name}")
    pivot = json.load(open(os.path.join(GAME, "assets/heroes/fox/woodland_explorer/walk/frames.json"), encoding="utf-8"))["pivot"]
    ys, xs = np.nonzero(frame[..., 3] > 10)
    top, left = int(ys.min()), int(xs.min())
    cut = frame[top : int(ys.max()) + 1, left : int(xs.max()) + 1]
    return cut, (pivot[0] - left, pivot[1] - top)


def place_hero(canvas, feet, height, sprite, offset):
    """Draw the hero with its feet at ``feet`` (full-size painting coordinates), height in pixels."""
    scale = height / sprite.shape[0]
    scaled = resize(sprite, max(1, round(sprite.shape[1] * scale)), max(1, round(sprite.shape[0] * scale)))
    left = round(feet[0] - offset[0] * scale)
    top = round(feet[1] - offset[1] * scale)
    h, w = scaled.shape[:2]
    y0, x0 = max(top, 0), max(left, 0)
    y1, x1 = min(top + h, canvas.shape[0]), min(left + w, canvas.shape[1])
    part = scaled[y0 - top : y1 - top, x0 - left : x1 - left]
    canvas[y0:y1, x0:x1] = over(part[..., :3].astype(np.float64), part[..., 3].astype(np.float64), canvas[y0:y1, x0:x1])


def line(canvas, y, x0, x1, colour, dash=10):
    for x in range(x0, x1):
        if (x // dash) % 2 == 0:
            canvas[y : y + 2, x] = colour


def main():
    os.makedirs(OUT, exist_ok=True)
    scene = json.load(open(os.path.join(GAME, "assets/scenes/island_01/scene.json"), encoding="utf-8"))
    painting = load("public/game/scene/island_01.png")
    maps = load("public/game/scene/map.png")
    objects = load("public/game/scene/objects.png")
    walk = maps[..., 0] > 127
    pond = maps[..., 1] > 0
    ids = objects[..., 1]
    print("walkable pixels", int(walk.sum()), "pond pixels", int(pond.sum()), "island pixels", int((painting[..., 3] > 128).sum()))

    save(half(painting), "island.png")

    tint = np.zeros(painting.shape[:2] + (3,))
    amount = np.zeros(painting.shape[:2])
    tint[pond], amount[pond] = (50, 120, 230), 1.0
    tint[walk], amount[walk] = (40, 190, 100), 1.0
    save(half(figure(painting, tint, 0.78, amount)), "island-walk.png")

    tint = np.zeros(painting.shape[:2] + (3,))
    amount = np.zeros(painting.shape[:2])
    present = [int(v) for v in np.unique(ids) if v > 0]
    for index, value in enumerate(present):
        tint[ids == value], amount[ids == value] = OBJECT_COLOURS[index % len(OBJECT_COLOURS)], 1.0
    print("object ids", present, [layer["name"] for layer in scene["object_layers"]])
    save(half(figure(painting, tint, 0.85, amount)), "island-objects.png")

    # What scene.json adds to the painting.
    canvas = dimmed(painting)
    for x, y in scene["tour"]:
        disk(canvas, x, y, 9, (240, 150, 40), ring=3)
    for x, y in scene["path_surface_seeds"]:
        disk(canvas, x, y, 12, (40, 170, 90), ring=4)
    disk(canvas, *scene["pond_seed"], 12, (40, 110, 230), ring=4)
    disk(canvas, *scene["start"], 14, (20, 20, 20), ring=5)
    save(half(opaque(canvas)), "island-seeds.png")

    # Every destination of the navigation test: a grid over the painting, kept where the hero may stand.
    canvas = dimmed(painting)
    destinations = [(x, y) for y in range(TEST_FIRST, painting.shape[0], TEST_STEP) for x in range(TEST_FIRST, painting.shape[1], TEST_STEP) if walk[y, x]]
    print("test destinations", len(destinations))
    for x, y in destinations:
        disk(canvas, x, y, 7, (40, 170, 90), ring=2)
    disk(canvas, *scene["start"], 14, (20, 20, 20), ring=5)
    save(half(opaque(canvas)), "island-tests.png")

    # The hero at three depths: height 56 px at the top of the path, 72 px at the bottom.
    sprite, offset = hero_sprite("walk_front_1.png")
    crops = []
    for x, y in ([830, 242], [410, 395], [800, 725]):
        canvas = np.concatenate([np.array(painting[..., :3], dtype=np.float64), np.zeros(painting.shape[:2] + (1,))], axis=2)
        base = over(painting[..., :3].astype(np.float64), painting[..., 3].astype(np.float64), PAPER)
        place_hero(base, (x, y), hero_height(y, scene), sprite, offset)
        top = min(max(y - 230, 0), painting.shape[0] - 300)
        left = min(max(x - 150, 0), painting.shape[1] - 300)
        crops.append(base[top : top + 300, left : left + 300])
        print("hero at y", y, "height", round(hero_height(y, scene), 1))
    del canvas
    save(opaque(np.concatenate(crops, axis=1)), "island-depth.png")

    # Behind and in front of the tent: the same hero, the ground line of the tent in between.
    tent = next(index for index, layer in enumerate(scene["object_layers"], start=1) if layer["name"] == "tent")
    ground = scene["object_layers"][tent - 1]["ground"]
    for name, feet_y in (("island-behind.png", ground - 14), ("island-front.png", ground + 26)):
        base = over(painting[..., :3].astype(np.float64), painting[..., 3].astype(np.float64), PAPER)
        place_hero(base, (918, feet_y), hero_height(feet_y, scene), sprite, offset)  # half of it overlaps the left edge of the tent
        if feet_y < ground:  # behind: the pixels of the object are drawn again over the hero
            mask = ids == tent
            base[mask] = over(painting[..., :3].astype(np.float64)[mask], painting[..., 3].astype(np.float64)[mask], PAPER)
        line(base, ground, 880, 1260, (230, 60, 60))
        save(opaque(base[400:700, 880:1260]), name)

    frames = [load(f"assets/heroes/fox/woodland_explorer/walk/walk_side_{n}.png") for n in range(1, 7)]
    scaled = [half(frame) for frame in frames]
    height = max(frame.shape[0] for frame in scaled)
    width = sum(frame.shape[1] for frame in scaled)
    strip = np.zeros((height, width, 4), dtype=np.uint8)
    x = 0
    for frame in scaled:
        h, w = frame.shape[:2]
        strip[height - h :, x : x + w] = frame
        x += w
    save(strip, "fox-walk.png")


main()

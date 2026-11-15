"""Make reduced copies of Stonktrooper pictures for the blog post (read only on the game projects).

Run with Blender in the background (it reads PNG and WebP, scales and writes PNG and JPEG):

    blender --background --factory-startup --python scripts/make-stonktrooper-media.py

Reads from ../stonktrooper-mobile/play-store, ../stonktrooper/public/achievements and
../stonktrooper-preview/designs, writes to materials/stonktrooper/. The originals are never changed.

    store-*.jpg       images of the Google Play listing (key art and four screens), 420 px wide
    ach-*.png         eight achievement pictures, 220 px wide, transparent
    vault-*.png       four briefcase designs, 260 px wide, transparent
"""

import os

import bpy

GITHUB = r"C:\Users\MartinByalov\Documents\GitHub"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "materials", "stonktrooper")
STORE = os.path.join(GITHUB, "stonktrooper-mobile", "play-store")
ACHIEVEMENTS = os.path.join(GITHUB, "stonktrooper", "public", "achievements")
DESIGNS = os.path.join(GITHUB, "stonktrooper-preview", "designs")

JOBS = [
    (os.path.join(STORE, "image-2.png"), "store-jump.jpg", 420),
    (os.path.join(STORE, "image-5.png"), "store-ride.jpg", 420),
    (os.path.join(STORE, "image-4.png"), "store-bosses.jpg", 420),
]
for name in ("all-time-high", "bagholder", "bear-buster", "bull-breaker", "bulldozer", "coinqueror", "copiumancer", "hat-collector"):
    JOBS.append((os.path.join(ACHIEVEMENTS, f"{name}.webp"), f"ach-{name}.png", 220))
for name in ("all-time-highness", "diamond-hands", "event-horizon", "liquidation-lid"):
    JOBS.append((os.path.join(DESIGNS, f"vault-{name}.png"), f"vault-{name}.png", 260))


def main():
    os.makedirs(OUT, exist_ok=True)
    scene = bpy.context.scene
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    for source, target, width in JOBS:
        image = bpy.data.images.load(source, check_existing=False)
        image.colorspace_settings.name = "Non-Color"
        original = tuple(image.size)
        height = round(original[1] * width / original[0])
        image.scale(width, height)
        path = os.path.join(OUT, target)
        if target.endswith(".jpg"):
            scene.render.image_settings.file_format = "JPEG"
            scene.render.image_settings.quality = 82
            scene.render.image_settings.color_mode = "RGB"
            image.save_render(path, scene=scene)
        else:
            image.filepath_raw = path
            image.file_format = "PNG"
            image.save()
        print(target, original, "->", (width, height), os.path.getsize(path) // 1024, "KB")
        bpy.data.images.remove(image)


main()

"""Where things live on disk. The folders can move; the public URLs in
main.py must not, because the pages and saved links depend on them."""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_FILE = os.path.join(ROOT, ".env")

WEB_DIR = os.path.join(ROOT, "web")
DESIGN_SYSTEM_DIR = os.path.join(ROOT, "design-system")
COREUI_ICONS_DIR = os.path.join(ROOT, "node_modules", "@coreui", "icons")

STYLE03_DIR = os.path.join(ROOT, "data", "style03")
STYLE03_MANIFEST = os.path.join(STYLE03_DIR, "style03_asset_manifest.json")
STYLE03_SETTINGS = os.path.join(STYLE03_DIR, "style03_icon_settings.json")

VEHICLES_DIR = os.path.join(ROOT, "data", "vehicles")
VEHICLE_REF_IMAGE = os.path.join(VEHICLES_DIR, "vehicle_base_reference.png")

# Data files served at the site root: URL -> file.
DATA_FILES = {
    "/vehicle_catalog.json": os.path.join(VEHICLES_DIR, "vehicle_catalog.json"),
    "/vehicle_prompts.json": os.path.join(VEHICLES_DIR, "vehicle_prompts.json"),
    "/vehicle_prompts.txt": os.path.join(VEHICLES_DIR, "vehicle_prompts.txt"),
    "/style03_icon_settings.json": STYLE03_SETTINGS,
    "/style03_asset_manifest.json": STYLE03_MANIFEST,
}

"""Import the approved Roda Berkah ZIPs from an asset package directory."""
import json
from math import isfinite
from pathlib import Path
import sys
from urllib.parse import quote
from zipfile import ZipFile

APP = Path(__file__).resolve().parents[1]
PACKS = {
    "mtb": ("MTB", "MTB Trek Marlin", "hardtail"),
    "folding_bike": ("Folding_Bike", "Folding Bike", "lipat"),
    "road_bike": ("Road_Bike", "Road Bike Orbea", "endurance"),
    "fixie": ("Fixie", "Fixie STATE", "track"),
    "classic_26": ("26_Classic", "26 Classic", "cruiser step-through"),
}
GROUPS = {"wheel": "wheels", "brake": "brakes", "drivetrain": "transmission",
          "steering": "cockpit", "seating": "contact", "accessory": "accessories"}
DEMO_DEFAULT_COLORS = {
    "mtb": "red",
    "folding_bike": "brown",
    "road_bike": "blue",
    "fixie": "black",
    "classic_26": "yellow",
}


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def mtb_layout_overrides(layout, parts):
    edits = json.loads((APP / "scripts" / "susunan-mtb.json").read_text(encoding="utf-8-sig"))
    width, height = layout["width"], layout["height"]
    if (edits["version"] != 1 or edits["canvas"] != {"width": width, "height": height}
            or edits.get("profile_id", layout["profile_id"]) != layout["profile_id"]):
        raise ValueError("MTB layout edits do not match this profile")
    slots = {part["slot_id"] for part in parts}
    result = {}
    for slot, coordinates in edits["overrides"].items():
        x, y, w, h = (coordinates[key] for key in ("x", "y", "w", "h"))
        if (slot not in slots or not all(isfinite(value) for value in (x, y, w, h))
                or min(x, y) < 0 or min(w, h) <= 0 or x + w > width or y + h > height):
            raise ValueError(f"Invalid MTB layout coordinates for {slot}")
        result[slot] = [x, y, w, h]
    return result


def convert(source, bike, package, label, style):
    output = APP / "public" / "demo-bikes" / bike
    output.mkdir(parents=True, exist_ok=True)
    url = f"/demo-bikes/{bike}"
    with ZipFile(source / f"Roda_Berkah_Aset_{package}_WebP_18_Warna.zip") as archive:
        def load(prefix):
            name = next(name for name in archive.namelist() if name.startswith(prefix) and name.endswith(".json"))
            return json.loads(archive.read(name).decode("utf-8-sig"))

        manifest = load("manifest-aset")
        layout = load("layout-anatomi")
        by_path = {asset["image_path"]: asset for asset in manifest["assets"]}
        assets = {}

        def image(path):
            if path not in assets:
                name = Path(path).name
                if name in assets.values():
                    raise ValueError(f"Duplicate WebP name in {bike}: {name}")
                (output / name).write_bytes(archive.read(path))
                assets[path] = name
            return f"{url}/{quote(assets[path])}"

        colors = layout["colors"]
        assert len(colors) == len({color["id"] for color in colors}) == 18
        whole = {color["id"]: image(color["full"]) for color in colors}
        default = DEMO_DEFAULT_COLORS[bike]
        baseline = next(color for color in colors if color["id"] == manifest["default_frame_color_id"])
        canvas_w, canvas_h = layout["width"], layout["height"]
        overrides = mtb_layout_overrides(layout, baseline["parts"]) if bike == "mtb" else {}
        whole_w = canvas_w * 0.9
        whole_h = whole_w / baseline["fullRatio"]
        nodes = []
        nodes_by_slot = {
            color["id"]: {part["slot_id"]: part for part in color["parts"]} for color in colors
        }
        frame_count = 0
        for part in baseline["parts"]:
            details = by_path[part["url"]]
            group = details.get("component_group") or "structure"
            is_frame = details["component_type"] == "frame" and frame_count == 0
            if is_frame:
                frame_count += 1
            w, h = part["w"], part["h"]
            ox, oy = part["origin"]
            expl = overrides.get(part["slot_id"], [part["x"], part["y"], w, h])
            anchor = [canvas_w * .05 + ox * whole_w - w / 2,
                      (canvas_h - whole_h) / 2 + oy * whole_h - h / 2, w, h]
            variants = {
                code: image(lookup[part["slot_id"]]["url"]) for code, lookup in nodes_by_slot.items()
            }
            nodes.append({
                "id": "frame" if is_frame else part["slot_id"], "label": part["label"],
                "group": GROUPS.get(group, group), "category": details["component_type"],
                "description": details["description"], "anchor": anchor, "exploded": expl,
                "images": variants,
            })
        assert frame_count == 1
        supporting_details = []
        for part in layout.get("details", []) + layout.get("wheelDetails", []):
            meta = by_path.get(part["url"])
            supporting_details.append({"label": part["label"], "image": image(part["url"]),
                                       "description": (meta or {}).get("description") or part.get("placement", "")})
        missing = set(by_path) - assets.keys()
        if missing:
            raise ValueError(f"Assets missing from {bike} anatomy: {sorted(missing)}")
        write_json(output / "anatomy.json", {
            "profile_id": layout["profile_id"], "bike_type": bike, "style": style, "label": label,
            "canvas": [canvas_w, canvas_h], "whole": whole, "nodes": nodes, "details": supporting_details,
        })
        return {
            "label": label, "style": style, "profileId": layout["profile_id"], "defaultColor": default,
            "colors": {color["id"]: {"label": color["label"], "hex": color["hex"]} for color in colors},
            "anatomyUrl": f"{url}/anatomy.json",
            "previewUrl": whole[default],
        }


if __name__ == "__main__":
    packages = Path(sys.argv[1])
    catalog = {bike: convert(packages, bike, *info) for bike, info in PACKS.items()}
    write_json(APP / "src/app/api/demo-recommend/catalog.json", catalog)

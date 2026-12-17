#!/bin/bash

python3 - <<'PY'
from pathlib import Path
import xml.etree.ElementTree as ET

root = ET.Element("files")
for path in sorted(Path(".").glob("*.mp4")):
    ET.SubElement(root, "file").text = path.name

ET.indent(root, space="  ")
ET.ElementTree(root).write(
    "videos.xml",
    encoding="utf-8",
    xml_declaration=True,
)
PY

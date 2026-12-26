#!/usr/bin/env python3
"""Fetch intrinsic dimensions for film images missing width/height.

Reads js/film-images.js, partial-downloads (Range: bytes=0-16383, falling
back to the full body) each entry without width, parses JPEG SOF / PNG IHDR,
and writes width/height back into the entries. Idempotent: entries that
already carry dimensions are skipped.

Usage: tools/film-dims.py [path-to-film-images.js]
"""
import json
import pathlib
import re
import struct
import subprocess
import sys

path = pathlib.Path(sys.argv[1] if len(sys.argv) > 1
                    else "js/film-images.js")
text = path.read_text()

PAT = re.compile(r"\{ src: '([^']+)', alt: '[^']*'(, width: (\d+), height: (\d+))? \}")
missing = [m.group(1) for m in PAT.finditer(text) if not m.group(3)]
if not missing:
    print("all entries carry dimensions")
    sys.exit(0)
print(f"missing dimensions: {len(missing)}")


def dims(b):
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        w, h = struct.unpack(">II", b[16:24])
        return w, h
    i, n = 2, len(b)
    while i < n - 9:
        if b[i] != 0xFF:
            i += 1
            continue
        marker = b[i + 1]
        if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7,
                      0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
            h, w = struct.unpack(">HH", b[i + 5:i + 9])
            return w, h
        if marker in (0xD8, 0x01) or 0xD0 <= marker <= 0xD7:
            i += 2
            continue
        length = struct.unpack(">H", b[i + 2:i + 4])[0]
        i += 2 + length
    return None


recovered = 0
for u in missing:
    for args in (["-r", "0-16383"], []):
        cmd = ["curl", "-s", "--max-time", "40"] + args + [u]
        r = subprocess.run(cmd, capture_output=True)
        d = dims(r.stdout) if r.stdout else None
        if d:
            old = "{ src: '" + u + "', alt: 'Film photograph' }"
            new = (f"{{ src: '{u}', alt: 'Film photograph', "
                   f"width: {d[0]}, height: {d[1]} }}")
            assert text.count(old) == 1, u
            text = text.replace(old, new)
            recovered += 1
            break

path.write_text(text)
still = [m.group(1) for m in PAT.finditer(text) if not m.group(3)]
print(f"recovered {recovered}; still missing: {len(still)}")
if still:
    pathlib.Path("/tmp/opencode/film-dims-missing.json").write_text(json.dumps(still))
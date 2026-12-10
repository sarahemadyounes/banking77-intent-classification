"""Download and verify the Banking77 model archives."""

import argparse
import hashlib
import json
import shutil
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen


MODELS = Path(__file__).resolve().parent
RELEASE = "https://github.com/sarahemadyounes/banking77-intent-classification/releases/download/v1.0"


def checksum(path):
    with path.open("rb") as file:
        return hashlib.file_digest(file, "sha256").hexdigest()


def fetch(name, destination, digest):
    if destination.is_file() and checksum(destination) == digest:
        return
    pending = destination.with_name(destination.name + ".partial")
    print(f"Downloading {name}", flush=True)
    with urlopen(f"{RELEASE}/{quote(name)}", timeout=60) as response, pending.open("wb") as file:
        shutil.copyfileobj(response, file, length=1024 * 1024)
    if checksum(pending) != digest:
        raise ValueError(f"Checksum failed for {name}")
    pending.replace(destination)


def fetch_archive(name, digest, parts):
    archive = MODELS / name
    if archive.is_file() and checksum(archive) == digest:
        print(f"Already verified {name}")
        return
    if parts:
        cache = MODELS / f"banking77_models_download_{name}"
        cache.mkdir(parents=True, exist_ok=True)
        for part in parts:
            fetch(part["name"], cache / part["name"], part["sha256"])
        pending = cache / archive.name
        with pending.open("wb") as output:
            for part in parts:
                with (cache / part["name"]).open("rb") as source:
                    shutil.copyfileobj(source, output, length=1024 * 1024)
        if checksum(pending) != digest:
            raise ValueError(f"The parts did not reconstruct {name}")
        pending.replace(archive)
        for part in parts:
            (cache / part["name"]).unlink()
        cache.rmdir()
    else:
        fetch(name, archive, digest)
    print(f"Verified {name}")


def main():
    manifest = json.loads((MODELS / "manifest.json").read_text(encoding="utf-8"))
    parts_by_name = json.loads((MODELS / "release-assets.json").read_text(encoding="utf-8"))
    archives = {record["archive"]: record["sha256"] for record in manifest["models"]}
    quantized = manifest["quantized_archive"]
    archives[quantized["archive"]] = quantized["sha256"]

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archives", nargs="*", help="ZIP filenames to download. Defaults to all models.")
    args = parser.parse_args()
    selected = args.archives or list(archives)
    for name in selected:
        if name not in archives:
            parser.error(f"Unknown archive: {name}")
        fetch_archive(name, archives[name], parts_by_name.get(name, []))


if __name__ == "__main__":
    main()

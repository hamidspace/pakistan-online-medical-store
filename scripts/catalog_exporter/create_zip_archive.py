# scripts/catalog_exporter/create_zip_archive.py
import os
import zipfile

BASE_DIR = r"D:\online medical store project"
ZIP_PATH = os.path.join(BASE_DIR, "pakistan_medical_store_catalog_project.zip")

EXCLUDE_DIRS = {".git", ".firebase", "node_modules", "temp", "__pycache__", ".vscode", "backups"}
EXCLUDE_EXTS = {".key", ".pem", ".env"}
# Restricted internal records must NOT ship in the public-ready package (prompt §17).
EXCLUDE_FILES = {
    "internal_source_provenance.csv",
    "internal_source_provenance.json",
    "restricted_market_prices.csv",
    "restricted_market_prices.json",
}

def build_zip():
    print(f"Creating ZIP archive at {ZIP_PATH}...")
    if os.path.exists(ZIP_PATH):
        try:
            os.remove(ZIP_PATH)
        except Exception:
            pass

    included_count = 0
    skipped_count = 0
    with zipfile.ZipFile(ZIP_PATH, 'w', zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(BASE_DIR):
            # prune excluded dirs
            dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]

            for file in files:
                ext = os.path.splitext(file)[1].lower()
                if ext in EXCLUDE_EXTS:
                    skipped_count += 1
                    continue
                if file.endswith(".zip"):
                    continue
                if file in EXCLUDE_FILES:
                    skipped_count += 1
                    continue
                full_path = os.path.join(root, file)
                rel_path = os.path.relpath(full_path, BASE_DIR)

                # Skip raw competitor html cache if too large
                if "data\\raw" in rel_path and file.endswith(".html"):
                    skipped_count += 1
                    continue
                # Skip polluted bulk intermediate artifacts (superseded by master)
                if "data\\raw\\bulk" in rel_path:
                    skipped_count += 1
                    continue

                zf.write(full_path, rel_path)
                included_count += 1

    size_mb = os.path.getsize(ZIP_PATH) / (1024 * 1024)
    print(f"Archive successfully created: {included_count} files included, {skipped_count} restricted/temp files skipped ({size_mb:.2f} MB)")

if __name__ == "__main__":
    build_zip()

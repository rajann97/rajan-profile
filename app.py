from pathlib import Path
from flask import Flask, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
app = Flask(__name__, static_folder=None)

@app.get("/")
def home():
    return send_from_directory(BASE_DIR, "index.html")

@app.get("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(BASE_DIR / "assets", filename)

@app.get("/<path:filename>")
def files(filename):
    # Serves local portfolio files such as the profile image.
    return send_from_directory(BASE_DIR, filename)

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 8000))
    app.run(host="0.0.0.0", port=port)

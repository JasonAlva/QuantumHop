"""Thin Flask API shell."""

from __future__ import annotations

from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

from . import attack_detector, config, logger, router, sender

FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"
app = Flask(__name__, static_folder=str(FRONTEND_DIST / "assets"), static_url_path="/assets")


@app.get("/api/events")
def events():
    return jsonify(logger.get_events())


@app.post("/api/send")
def send():
    payload = request.get_json(silent=True) or {}
    return jsonify({"received": sender.send_message(payload.get("message", ""))})


@app.post("/api/attack")
def attack():
    try:
        return jsonify({"mode": attack_detector.set_attack_mode((request.get_json(silent=True) or {}).get("mode", "normal"))})
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400


@app.post("/api/reset")
def reset():
    logger.clear_events(); router.reset_routes(); attack_detector.reset_detector()
    return jsonify({"ok": True})


@app.get("/api/status")
def status():
    return jsonify(router.get_node_statuses())


@app.get("/")
def index():
    return send_from_directory(FRONTEND_DIST, "index.html")


@app.get("/<path:path>")
def frontend(path):
    target = FRONTEND_DIST / path
    return send_from_directory(FRONTEND_DIST, path if target.exists() else "index.html")


if __name__ == "__main__":
    app.run(host=config.HOST, port=config.API_PORT, debug=False, use_reloader=False)

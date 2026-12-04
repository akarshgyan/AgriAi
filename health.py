"""
=========================================================
AgriAI — Crop Health API
File: backend/routes/health.py
=========================================================
"""

from flask import Blueprint, jsonify


# =======================================================
# BLUEPRINT
# =======================================================

health_bp = Blueprint(
    "crop_health",
    __name__,
    url_prefix="/api/health"
)


# =======================================================
# HEALTH STATUS
# =======================================================

@health_bp.route("", methods=["GET"])
def health_status():

    return jsonify({

        "success": True,

        "service":
            "Crop Health AI",

        "status":
            "ready",

        "message":
            "Crop health analysis service is ready."

    })
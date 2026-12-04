"""
=========================================================
AgriAI — Flask Application
File: backend/app.py

Purpose:
- Start Flask application
- Serve frontend
- Configure database
- Register API routes
=========================================================
"""

import sys
from pathlib import Path


# =======================================================
# PROJECT PATHS
# =======================================================

BACKEND_DIR = Path(__file__).resolve().parent

PROJECT_DIR = BACKEND_DIR.parent

FRONTEND_DIR = PROJECT_DIR / "frontend"


# =======================================================
# PYTHON IMPORT PATH
# =======================================================

# Allows Python to find:
#
# ml/
# routes/
# database/
#
# when running:
#
# python backend/app.py

if str(PROJECT_DIR) not in sys.path:

    sys.path.insert(
        0,
        str(PROJECT_DIR)
    )


# =======================================================
# FLASK IMPORTS
# =======================================================

from flask import (
    Flask,
    jsonify,
    send_from_directory
)

from flask_cors import CORS

from sqlalchemy import text

from config import Config

from database.connection import init_database


# =======================================================
# API ROUTES
# =======================================================

from routes.dashboard import dashboard_bp

from routes.crops import crops_bp

from routes.health import health_bp

from routes.irrigation import irrigation_bp

from routes.crop_recommendation import (
    crop_recommendation_bp
)


# =======================================================
# CREATE APPLICATION
# =======================================================

app = Flask(
    __name__,
    static_folder=str(FRONTEND_DIR),
    static_url_path=""
)


# =======================================================
# LOAD CONFIGURATION
# =======================================================

app.config.from_object(
    Config
)


# =======================================================
# ENABLE CORS
# =======================================================

CORS(app)


# =======================================================
# DATABASE
# =======================================================

try:

    db = init_database(app)

    print(
        "Database initialized successfully."
    )

except Exception as error:

    print(
        "Database initialization warning:",
        error
    )

    db = None


# =======================================================
# REGISTER API BLUEPRINTS
# =======================================================

app.register_blueprint(
    dashboard_bp
)

app.register_blueprint(
    crops_bp
)

app.register_blueprint(
    health_bp
)

app.register_blueprint(
    irrigation_bp
)

app.register_blueprint(
    crop_recommendation_bp
)


# =======================================================
# FRONTEND — HOME PAGE
# =======================================================

@app.route("/")
def frontend_home():

    return send_from_directory(
        str(FRONTEND_DIR),
        "index.html"
    )


# =======================================================
# FRONTEND — CROP RECOMMENDATION
# =======================================================

@app.route(
    "/crop-recommendation"
)
def crop_recommendation_page():

    return send_from_directory(
        str(FRONTEND_DIR),
        "crop-recommendation.html"
    )


# =======================================================
# FRONTEND — DASHBOARD
# =======================================================

@app.route(
    "/dashboard"
)
def dashboard_page():

    return send_from_directory(
        str(FRONTEND_DIR),
        "dashboard.html"
    )


# =======================================================
# API STATUS
# =======================================================

@app.route("/api")
def api_status():

    return jsonify({

        "success": True,

        "service":
            "AgriAI API",

        "status":
            "running",

        "available_endpoints": [

            "/api",

            "/api/dashboard",

            "/api/crops",

            "/api/health",

            "/api/irrigation/<farm_id>",

            "/api/recommend/crop"

        ]

    })


# =======================================================
# DATABASE STATUS
# =======================================================

@app.route("/api/database")
def database_status():

    if db is None:

        return jsonify({

            "success": False,

            "database":
                "not_initialized"

        }), 503


    try:

        db.session.execute(
            text("SELECT 1")
        )


        return jsonify({

            "success": True,

            "database":
                "connected"

        })


    except Exception as error:

        print(
            "Database check failed:",
            error
        )


        return jsonify({

            "success": False,

            "database":
                "disconnected",

            "message":
                str(error)

        }), 503


# =======================================================
# 404 ERROR
# =======================================================

@app.errorhandler(404)
def page_not_found(error):

    return jsonify({

        "success": False,

        "error":
            "Endpoint not found",

        "message":
            "The requested page or API endpoint does not exist."

    }), 404


# =======================================================
# 500 ERROR
# =======================================================

@app.errorhandler(500)
def internal_server_error(error):

    return jsonify({

        "success": False,

        "error":
            "Internal server error",

        "message":
            "An unexpected server error occurred."

    }), 500


# =======================================================
# RUN APPLICATION
# =======================================================

if __name__ == "__main__":

    print()

    print(
        "=========================================="
    )

    print(
        "        AgriAI Backend Starting"
    )

    print(
        "=========================================="
    )

    print()

    print(
        "Project:"
    )

    print(
        str(PROJECT_DIR)
    )

    print()

    print(
        "Website:"
    )

    print(
        "http://127.0.0.1:5000/"
    )

    print()

    print(
        "Dashboard:"
    )

    print(
        "http://127.0.0.1:5000/dashboard"
    )

    print()

    print(
        "Crop Recommendation:"
    )

    print(
        "http://127.0.0.1:5000/crop-recommendation"
    )

    print()

    print(
        "API:"
    )

    print(
        "http://127.0.0.1:5000/api"
    )

    print()

    print(
        "=========================================="
    )

    print()


    app.run(

        host="127.0.0.1",

        port=5000,

        debug=app.config.get(
            "DEBUG",
            True
        )

    )
"""
=========================================================
AgriAI — Database Connection
File: backend/database/connection.py

Purpose:
- Create SQLAlchemy database connection
- Provide database session
- Keep database logic separate from Flask routes
=========================================================
"""

from flask_sqlalchemy import SQLAlchemy


# =======================================================
# DATABASE OBJECT
# =======================================================

db = SQLAlchemy()


# =======================================================
# INITIALIZE DATABASE
# =======================================================

def init_database(app):
    """
    Initialize SQLAlchemy with the Flask application.
    """

    app.config[
        "SQLALCHEMY_DATABASE_URI"
    ] = app.config[
        "DATABASE_URL"
    ]

    app.config[
        "SQLALCHEMY_TRACK_MODIFICATIONS"
    ] = False

    db.init_app(app)

    return db
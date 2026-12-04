"""
=========================================================
AgriAI — Backend Configuration
File: backend/config.py
=========================================================
"""

import os

from dotenv import load_dotenv


# =======================================================
# LOAD ENVIRONMENT VARIABLES
# =======================================================

load_dotenv()


# =======================================================
# CONFIGURATION
# =======================================================

class Config:

    # Flask
    DEBUG = (
        os.getenv(
            "FLASK_DEBUG",
            "True"
        ).lower() == "true"
    )


    # Application
    APP_NAME = "AgriAI"

    APP_VERSION = "1.0.0"


    # API
    API_PREFIX = "/api"


    # Database
    DATABASE_URL = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:password@localhost:5432/agriai"
    )


    # Security
    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "change-this-secret-key"
    )
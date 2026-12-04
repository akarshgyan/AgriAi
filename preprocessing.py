"""
=========================================================
AgriAI — Crop Recommendation Preprocessing
File: ml/crop_recommendation/preprocessing.py

Purpose:
- Define ML input features
- Validate user input
- Prepare data for the model
=========================================================
"""

import numpy as np


# =======================================================
# MODEL FEATURES
# =======================================================

FEATURE_NAMES = [
    "nitrogen",
    "phosphorus",
    "potassium",
    "temperature",
    "humidity",
    "ph",
    "rainfall"
]


# =======================================================
# VALIDATE INPUT
# =======================================================

def validate_input(data):
    missing_features = [
        feature
        for feature in FEATURE_NAMES
        if feature not in data
    ]

    if missing_features:
        raise ValueError(
            "Missing features: " + ", ".join(missing_features)
        )

    for feature in FEATURE_NAMES:
        try:
            float(data[feature])
        except (TypeError, ValueError):
            raise ValueError(f"{feature} must be numeric.")

    return True


# =======================================================
# PREPARE INPUT
# =======================================================

def prepare_input(data):
    validate_input(data)

    values = [
        float(data["nitrogen"]),
        float(data["phosphorus"]),
        float(data["potassium"]),
        float(data["temperature"]),
        float(data["humidity"]),
        float(data["ph"]),
        float(data["rainfall"])
    ]

    return np.array([values], dtype=float)
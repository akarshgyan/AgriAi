"""
=========================================================
AgriAI — Crop Recommendation Prediction
File: ml/crop_recommendation/predict.py

Purpose:
- Load trained ML model
- Generate crop recommendation
- Return confidence
=========================================================
"""

from pathlib import Path

import joblib

try:
    from .preprocessing import prepare_input
except ImportError:
    from ml.crop_recommendation.preprocessing import prepare_input


# =======================================================
# MODEL LOCATION
# =======================================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = (
    BASE_DIR
    / "model"
    / "crop_recommendation.joblib"
)


# =======================================================
# LOAD MODEL
# =======================================================

def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            "Crop recommendation model has not been trained yet."
        )

    return joblib.load(MODEL_PATH)


# =======================================================
# PREDICT
# =======================================================

def predict_crop(data):
    model = load_model()

    features = prepare_input(data)

    prediction = model.predict(features)[0]

    confidence = None

    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(features)[0]
        confidence = float(max(probabilities) * 100)

    return {
        "crop": str(prediction),
        "confidence": round(confidence, 2) if confidence is not None else None
    }
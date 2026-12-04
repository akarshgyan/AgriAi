"""
=========================================================
AgriAI — Crop Recommendation Model Training
File: ml/crop_recommendation/train.py

Purpose:
- Load crop recommendation dataset
- Validate dataset
- Train Random Forest classifier
- Evaluate model
- Save trained model
=========================================================
"""

from pathlib import Path

import joblib
import pandas as pd

from sklearn.ensemble import RandomForestClassifier

from sklearn.model_selection import train_test_split

from sklearn.metrics import (
    accuracy_score,
    classification_report
)


# =======================================================
# PATHS
# =======================================================

BASE_DIR = Path(__file__).resolve().parent

DATASET_PATH = (
    BASE_DIR
    / "data"
    / "crop_recommendation.csv"
)

MODEL_DIR = (
    BASE_DIR
    / "model"
)

MODEL_PATH = (
    MODEL_DIR
    / "crop_recommendation.joblib"
)


# =======================================================
# FEATURES
# =======================================================

FEATURES = [
    "N",
    "P",
    "K",
    "temperature",
    "humidity",
    "ph",
    "rainfall"
]

TARGET = "label"


# =======================================================
# LOAD DATASET
# =======================================================

def load_dataset():
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found:\n{DATASET_PATH}"
        )

    data = pd.read_csv(DATASET_PATH)

    print()
    print("Dataset loaded successfully.")
    print(f"Rows: {len(data)}")
    print(f"Columns: {len(data.columns)}")

    return data


# =======================================================
# VALIDATE DATASET
# =======================================================

def validate_dataset(data):
    required_columns = FEATURES + [TARGET]

    missing_columns = [
        column
        for column in required_columns
        if column not in data.columns
    ]

    if missing_columns:
        raise ValueError(
            "Missing required columns: " + ", ".join(missing_columns)
        )

    missing_values = data[required_columns].isnull().sum()

    if missing_values.sum() > 0:
        print()
        print("Warning: Missing values detected.")
        print(missing_values[missing_values > 0])

    print()
    print("Number of crop classes:", data[TARGET].nunique())

    print()
    print("Crop classes:")
    print(sorted(data[TARGET].unique()))


# =======================================================
# TRAIN MODEL
# =======================================================

def train_model(data):
    X = data[FEATURES]
    y = data[TARGET]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    print()
    print("Training samples:", len(X_train))
    print("Testing samples:", len(X_test))

    model = RandomForestClassifier(
        n_estimators=300,
        random_state=42,
        n_jobs=-1,
        max_features="sqrt"
    )

    print()
    print("Training Random Forest...")

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)

    print()
    print("======================================")
    print("MODEL ACCURACY:", f"{accuracy * 100:.2f}%")
    print("======================================")

    print()
    print("Classification Report:")
    print(classification_report(y_test, predictions, zero_division=0))

    return model


# =======================================================
# SAVE MODEL
# =======================================================

def save_model(model):
    MODEL_DIR.mkdir(parents=True, exist_ok=True)

    joblib.dump(model, MODEL_PATH)

    print()
    print("Model saved successfully:")
    print(MODEL_PATH)


# =======================================================
# MAIN
# =======================================================

def main():
    print()
    print("======================================")
    print("     AgriAI Crop Recommendation AI")
    print("======================================")

    data = load_dataset()

    validate_dataset(data)

    model = train_model(data)

    save_model(model)

    print()
    print("Training completed.")


# =======================================================
# RUN
# =======================================================

if __name__ == "__main__":
    main()
"""
=========================================================
AgriAI — Crop Recommendation API
File: backend/routes/crop_recommendation.py

Purpose:
- Receive soil and weather data
- Send data to ML model
- Return recommended crop
- Return model confidence
=========================================================
"""

from flask import (
    Blueprint,
    jsonify,
    request
)

from ml.crop_recommendation.predict import (
    predict_crop
)


# =======================================================
# BLUEPRINT
# =======================================================

crop_recommendation_bp = Blueprint(
    "crop_recommendation",
    __name__,
    url_prefix="/api/recommend"
)


# =======================================================
# CROP RECOMMENDATION
# =======================================================

@crop_recommendation_bp.route(
    "/crop",
    methods=["POST"]
)
def recommend_crop():

    # ---------------------------------------------------
    # Get JSON data
    # ---------------------------------------------------

    data = request.get_json(
        silent=True
    )


    if not data:

        return jsonify({

            "success": False,

            "message":
                "JSON input is required."

        }), 400


    # ---------------------------------------------------
    # Required fields
    # ---------------------------------------------------

    required_fields = [

        "nitrogen",

        "phosphorus",

        "potassium",

        "ph",

        "temperature",

        "humidity",

        "rainfall"

    ]


    missing_fields = [

        field

        for field in required_fields

        if field not in data

    ]


    if missing_fields:

        return jsonify({

            "success": False,

            "message":
                "Missing fields: "
                + ", ".join(
                    missing_fields
                )

        }), 400


    # ---------------------------------------------------
    # Run ML prediction
    # ---------------------------------------------------

    try:

        result = predict_crop(
            data
        )


        return jsonify({

            "success": True,

            "recommendation": {

                "crop":
                    result["crop"],

                "confidence":
                    result["confidence"]

            }

        })


    # ---------------------------------------------------
    # Invalid input
    # ---------------------------------------------------

    except ValueError as error:

        return jsonify({

            "success": False,

            "message":
                str(error)

        }), 400


    # ---------------------------------------------------
    # Model not trained
    # ---------------------------------------------------

    except FileNotFoundError as error:

        return jsonify({

            "success": False,

            "message":
                str(error)

        }), 503


    # ---------------------------------------------------
    # Unexpected error
    # ---------------------------------------------------

    except Exception as error:

        print(
            "Crop recommendation error:",
            error
        )


        return jsonify({

            "success": False,

            "message":
                "Crop recommendation failed."

        }), 500
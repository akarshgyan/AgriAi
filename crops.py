"""
=========================================================
AgriAI — Crops API
File: backend/routes/crops.py
=========================================================
"""

from flask import Blueprint, jsonify

from sqlalchemy import text

from database.connection import db


# =======================================================
# BLUEPRINT
# =======================================================

crops_bp = Blueprint(
    "crops",
    __name__,
    url_prefix="/api/crops"
)


# =======================================================
# GET ALL CROPS
# =======================================================

@crops_bp.route("", methods=["GET"])
def get_crops():

    # ---------------------------------------------------
    # Demo fallback
    # ---------------------------------------------------

    demo_crops = [

        {
            "id": 1,
            "name": "Rice",
            "scientific_name": "Oryza sativa",
            "category": "Cereal",
            "optimal_ph": {
                "min": 5.5,
                "max": 7.0
            }
        },

        {
            "id": 2,
            "name": "Wheat",
            "scientific_name": "Triticum aestivum",
            "category": "Cereal",
            "optimal_ph": {
                "min": 6.0,
                "max": 7.5
            }
        },

        {
            "id": 3,
            "name": "Maize",
            "scientific_name": "Zea mays",
            "category": "Cereal",
            "optimal_ph": {
                "min": 5.5,
                "max": 7.5
            }
        }

    ]


    try:

        crops = db.session.execute(

            text("""
                SELECT
                    crop_id,
                    crop_name,
                    scientific_name,
                    crop_category,
                    optimal_ph_min,
                    optimal_ph_max

                FROM crops

                ORDER BY crop_name
            """)

        ).mappings().all()


        # ------------------------------------------------
        # If database has no crops
        # ------------------------------------------------

        if not crops:

            return jsonify({

                "success": True,

                "count":
                    len(demo_crops),

                "crops":
                    demo_crops

            })


        # ------------------------------------------------
        # Convert database rows
        # ------------------------------------------------

        result = []


        for crop in crops:

            result.append({

                "id":
                    crop["crop_id"],

                "name":
                    crop["crop_name"],

                "scientific_name":
                    crop["scientific_name"],

                "category":
                    crop["crop_category"],

                "optimal_ph": {

                    "min":
                        float(
                            crop[
                                "optimal_ph_min"
                            ]
                        )
                        if crop[
                            "optimal_ph_min"
                        ] is not None
                        else None,

                    "max":
                        float(
                            crop[
                                "optimal_ph_max"
                            ]
                        )
                        if crop[
                            "optimal_ph_max"
                        ] is not None
                        else None

                }

            })


        return jsonify({

            "success": True,

            "count":
                len(result),

            "crops":
                result

        })


    except Exception as error:

        print(
            "Crops database warning:",
            error
        )


        # ------------------------------------------------
        # Database unavailable
        # ------------------------------------------------

        return jsonify({

            "success": True,

            "count":
                len(demo_crops),

            "crops":
                demo_crops,

            "source":
                "demo"

        })
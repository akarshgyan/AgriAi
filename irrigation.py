"""
=========================================================
AgriAI — Irrigation API
File: backend/routes/irrigation.py
=========================================================
"""

from flask import Blueprint, jsonify

from sqlalchemy import text

from database.connection import db


# =======================================================
# BLUEPRINT
# =======================================================

irrigation_bp = Blueprint(
    "irrigation",
    __name__,
    url_prefix="/api/irrigation"
)


# =======================================================
# GET IRRIGATION DATA
# =======================================================

@irrigation_bp.route(
    "/<int:farm_id>",
    methods=["GET"]
)
def get_irrigation(farm_id):

    # ---------------------------------------------------
    # Demo fallback
    # ---------------------------------------------------

    demo_data = [

        {
            "field": "North Field",

            "soil_moisture": 42.5,

            "water_required_liters": 1250,

            "water_used_liters": 1100,

            "status": "completed",

            "recommendation":
                "Irrigation completed. Soil moisture is within the target range.",

            "scheduled_at": None

        },

        {
            "field": "South Field",

            "soil_moisture": 31.8,

            "water_required_liters": 1800,

            "water_used_liters": 0,

            "status": "recommended",

            "recommendation":
                "Irrigation recommended based on low soil moisture.",

            "scheduled_at": None

        }

    ]


    # ---------------------------------------------------
    # DATABASE
    # ---------------------------------------------------

    try:

        records = db.session.execute(

            text("""
                SELECT

                    f.field_name,

                    ir.soil_moisture,

                    ir.water_required_liters,

                    ir.water_used_liters,

                    ir.irrigation_status,

                    ir.ai_recommendation,

                    ir.scheduled_at

                FROM irrigation_records ir

                JOIN fields f
                    ON ir.field_id =
                       f.field_id

                WHERE f.farm_id =
                      :farm_id

                ORDER BY
                    ir.created_at DESC
            """),

            {
                "farm_id":
                    farm_id
            }

        ).mappings().all()


        # ------------------------------------------------
        # No database records
        # ------------------------------------------------

        if not records:

            return jsonify({

                "success": True,

                "farm_id":
                    farm_id,

                "irrigation":
                    demo_data,

                "source":
                    "demo"

            })


        # ------------------------------------------------
        # Format records
        # ------------------------------------------------

        result = []


        for record in records:

            result.append({

                "field":
                    record["field_name"],

                "soil_moisture":
                    float(
                        record[
                            "soil_moisture"
                        ]
                    ),

                "water_required_liters":
                    float(
                        record[
                            "water_required_liters"
                        ]
                    ),

                "water_used_liters":
                    float(
                        record[
                            "water_used_liters"
                        ]
                    ),

                "status":
                    record[
                        "irrigation_status"
                    ],

                "recommendation":
                    record[
                        "ai_recommendation"
                    ],

                "scheduled_at":

                    record[
                        "scheduled_at"
                    ].isoformat()

                    if record[
                        "scheduled_at"
                    ]

                    else None

            })


        return jsonify({

            "success": True,

            "farm_id":
                farm_id,

            "irrigation":
                result

        })


    except Exception as error:

        print(
            "Irrigation database warning:",
            error
        )


        # ------------------------------------------------
        # Database unavailable
        # ------------------------------------------------

        return jsonify({

            "success": True,

            "farm_id":
                farm_id,

            "irrigation":
                demo_data,

            "source":
                "demo"

        })
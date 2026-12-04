"""
=========================================================
AgriAI — Dashboard API
File: backend/routes/dashboard.py
=========================================================
"""

from flask import Blueprint, jsonify

from sqlalchemy import text

from database.connection import db


# =======================================================
# BLUEPRINT
# =======================================================

dashboard_bp = Blueprint(
    "dashboard",
    __name__,
    url_prefix="/api/dashboard"
)


# =======================================================
# DASHBOARD
# =======================================================

@dashboard_bp.route("", methods=["GET"])
def get_dashboard():

    # ---------------------------------------------------
    # Default data
    # ---------------------------------------------------

    default_response = {

        "success": True,

        "farm": {

            "id": 1,

            "name":
                "Green Valley Farm",

            "location":
                "Tamil Nadu, India",

            "area_hectares":
                24.8,

            "soil_type":
                "Loamy"

        },

        "metrics": {

            "farm_health":
                92.5,

            "soil_moisture":
                67.3,

            "expected_yield":
                23.3,

            "water_saved":
                18.0

        }

    }


    # ---------------------------------------------------
    # Check database
    # ---------------------------------------------------

    try:

        farm_query = db.session.execute(

            text("""
                SELECT
                    farm_id,
                    farm_name,
                    location,
                    area_hectares,
                    soil_type

                FROM farms

                ORDER BY farm_id

                LIMIT 1
            """)

        ).mappings().first()


        # ------------------------------------------------
        # No farm found
        # ------------------------------------------------

        if not farm_query:

            return jsonify(
                default_response
            )


        farm_id = farm_query["farm_id"]


        # ------------------------------------------------
        # Farm health
        # ------------------------------------------------

        health_query = db.session.execute(

            text("""
                SELECT
                    AVG(ch.health_score)

                FROM crop_health ch

                JOIN field_crops fc
                    ON ch.field_crop_id =
                       fc.field_crop_id

                JOIN fields f
                    ON fc.field_id =
                       f.field_id

                WHERE f.farm_id =
                      :farm_id
            """),

            {
                "farm_id":
                    farm_id
            }

        ).scalar()


        # ------------------------------------------------
        # Soil moisture
        # ------------------------------------------------

        moisture_query = db.session.execute(

            text("""
                SELECT
                    AVG(sd.moisture)

                FROM soil_data sd

                JOIN fields f
                    ON sd.field_id =
                       f.field_id

                WHERE f.farm_id =
                      :farm_id
            """),

            {
                "farm_id":
                    farm_id
            }

        ).scalar()


        # ------------------------------------------------
        # Expected yield
        # ------------------------------------------------

        yield_query = db.session.execute(

            text("""
                SELECT
                    COALESCE(
                        SUM(fc.expected_yield),
                        0
                    )

                FROM field_crops fc

                JOIN fields f
                    ON fc.field_id =
                       f.field_id

                WHERE f.farm_id =
                      :farm_id

                AND fc.status =
                    'growing'
            """),

            {
                "farm_id":
                    farm_id
            }

        ).scalar()


        # ------------------------------------------------
        # Water saved
        # ------------------------------------------------

        water_query = db.session.execute(

            text("""
                SELECT
                    AVG(
                        water_saved_percentage
                    )

                FROM farm_analytics

                WHERE farm_id =
                      :farm_id
            """),

            {
                "farm_id":
                    farm_id
            }

        ).scalar()


        # ------------------------------------------------
        # Return database data
        # ------------------------------------------------

        return jsonify({

            "success":
                True,

            "farm": {

                "id":
                    farm_query["farm_id"],

                "name":
                    farm_query["farm_name"],

                "location":
                    farm_query["location"],

                "area_hectares":
                    float(
                        farm_query[
                            "area_hectares"
                        ]
                    ),

                "soil_type":
                    farm_query["soil_type"]

            },

            "metrics": {

                "farm_health":
                    round(
                        float(
                            health_query
                            if health_query
                            is not None
                            else 92.5
                        ),
                        1
                    ),

                "soil_moisture":
                    round(
                        float(
                            moisture_query
                            if moisture_query
                            is not None
                            else 67.3
                        ),
                        1
                    ),

                "expected_yield":
                    round(
                        float(
                            yield_query
                            if yield_query
                            is not None
                            else 23.3
                        ),
                        1
                    ),

                "water_saved":
                    round(
                        float(
                            water_query
                            if water_query
                            is not None
                            else 18.0
                        ),
                        1
                    )

            }

        })


    except Exception as error:

        print(
            "Dashboard database warning:",
            error
        )

        # -----------------------------------------------
        # If database fails, don't crash Flask.
        # Return demo dashboard data.
        # -----------------------------------------------

        return jsonify(
            default_response
        )
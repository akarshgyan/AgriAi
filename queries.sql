-- =====================================================
-- AGRIAI DATABASE — APPLICATION QUERIES
-- File: database/queries.sql
--
-- Purpose:
-- Reusable SQL queries used by the backend.
--
-- IMPORTANT:
-- These are reference queries.
-- Flask will eventually execute them through
-- the database layer.
-- =====================================================


-- =====================================================
-- 01. GET USER
-- =====================================================

SELECT
    user_id,
    full_name,
    email,
    role,
    created_at
FROM users
WHERE email = 'farmer@agriai.demo';


-- =====================================================
-- 02. GET FARM
-- =====================================================

SELECT
    farm_id,
    farm_name,
    location,
    area_hectares,
    soil_type
FROM farms
WHERE farm_id = 1;


-- =====================================================
-- 03. GET FARM WITH OWNER
-- =====================================================

SELECT
    f.farm_id,
    f.farm_name,
    f.location,
    f.area_hectares,
    u.full_name AS owner_name,
    u.email
FROM farms f
JOIN users u
    ON f.user_id = u.user_id
WHERE f.farm_id = 1;


-- =====================================================
-- 04. GET FARM FIELDS
-- =====================================================

SELECT
    field_id,
    field_name,
    area_hectares,
    soil_type,
    irrigation_type
FROM fields
WHERE farm_id = 1
ORDER BY field_name;


-- =====================================================
-- 05. GET CURRENT SOIL DATA
-- =====================================================

SELECT
    f.field_name,
    s.nitrogen,
    s.phosphorus,
    s.potassium,
    s.ph,
    s.moisture,
    s.temperature,
    s.recorded_at
FROM soil_data s
JOIN fields f
    ON s.field_id = f.field_id
WHERE f.farm_id = 1
ORDER BY s.recorded_at DESC;


-- =====================================================
-- 06. GET LATEST SOIL DATA PER FIELD
-- =====================================================

SELECT DISTINCT ON (s.field_id)

    s.field_id,

    f.field_name,

    s.nitrogen,

    s.phosphorus,

    s.potassium,

    s.ph,

    s.moisture,

    s.temperature,

    s.recorded_at

FROM soil_data s

JOIN fields f
    ON s.field_id = f.field_id

WHERE f.farm_id = 1

ORDER BY
    s.field_id,
    s.recorded_at DESC;


-- =====================================================
-- 07. GET CURRENT CROPS
-- =====================================================

SELECT

    f.field_name,

    c.crop_name,

    fc.planting_date,

    fc.expected_harvest_date,

    fc.expected_yield,

    fc.actual_yield,

    fc.status

FROM field_crops fc

JOIN fields f
    ON fc.field_id = f.field_id

JOIN crops c
    ON fc.crop_id = c.crop_id

WHERE f.farm_id = 1

AND fc.status = 'growing';


-- =====================================================
-- 08. GET CROP HEALTH
-- =====================================================

SELECT

    f.field_name,

    c.crop_name,

    ch.health_score,

    ch.disease_name,

    ch.disease_probability,

    ch.recommendation,

    ch.analyzed_at

FROM crop_health ch

JOIN field_crops fc
    ON ch.field_crop_id = fc.field_crop_id

JOIN fields f
    ON fc.field_id = f.field_id

JOIN crops c
    ON fc.crop_id = c.crop_id

WHERE f.farm_id = 1

ORDER BY ch.analyzed_at DESC;


-- =====================================================
-- 09. GET LATEST CROP HEALTH
-- =====================================================

SELECT DISTINCT ON (fc.field_crop_id)

    f.field_name,

    c.crop_name,

    ch.health_score,

    ch.disease_name,

    ch.disease_probability,

    ch.recommendation

FROM crop_health ch

JOIN field_crops fc
    ON ch.field_crop_id = fc.field_crop_id

JOIN fields f
    ON fc.field_id = f.field_id

JOIN crops c
    ON fc.crop_id = c.crop_id

WHERE f.farm_id = 1

ORDER BY
    fc.field_crop_id,
    ch.analyzed_at DESC;


-- =====================================================
-- 10. GET WEATHER
-- =====================================================

SELECT

    temperature,

    humidity,

    rainfall,

    wind_speed,

    weather_condition,

    forecast_date

FROM weather_data

WHERE farm_id = 1

ORDER BY forecast_date;


-- =====================================================
-- 11. GET TODAY WEATHER
-- =====================================================

SELECT

    temperature,

    humidity,

    rainfall,

    wind_speed,

    weather_condition

FROM weather_data

WHERE farm_id = 1

AND forecast_date = CURRENT_DATE

ORDER BY recorded_at DESC

LIMIT 1;


-- =====================================================
-- 12. GET IRRIGATION STATUS
-- =====================================================

SELECT

    f.field_name,

    ir.soil_moisture,

    ir.water_required_liters,

    ir.water_used_liters,

    ir.irrigation_status,

    ir.ai_recommendation,

    ir.scheduled_at,

    ir.completed_at

FROM irrigation_records ir

JOIN fields f
    ON ir.field_id = f.field_id

WHERE f.farm_id = 1

ORDER BY ir.created_at DESC;


-- =====================================================
-- 13. GET LATEST IRRIGATION RECOMMENDATION
-- =====================================================

SELECT

    f.field_name,

    ir.soil_moisture,

    ir.water_required_liters,

    ir.ai_recommendation,

    ir.scheduled_at

FROM irrigation_records ir

JOIN fields f
    ON ir.field_id = f.field_id

WHERE f.farm_id = 1

ORDER BY ir.created_at DESC

LIMIT 1;


-- =====================================================
-- 14. GET MARKET PRICES
-- =====================================================

SELECT

    c.crop_name,

    mp.market_name,

    mp.location,

    mp.price_per_kg,

    mp.price_change_percentage,

    mp.recorded_date

FROM market_prices mp

JOIN crops c
    ON mp.crop_id = c.crop_id

WHERE mp.recorded_date = CURRENT_DATE

ORDER BY mp.price_change_percentage DESC;


-- =====================================================
-- 15. GET FARM EXPENSES
-- =====================================================

SELECT

    category,

    description,

    amount,

    expense_date

FROM farm_expenses

WHERE farm_id = 1

ORDER BY expense_date DESC;


-- =====================================================
-- 16. GET TOTAL EXPENSES
-- =====================================================

SELECT

    COALESCE(
        SUM(amount),
        0
    ) AS total_expenses

FROM farm_expenses

WHERE farm_id = 1;


-- =====================================================
-- 17. GET FARM REVENUE
-- =====================================================

SELECT

    c.crop_name,

    fr.quantity_kg,

    fr.price_per_kg,

    fr.total_amount,

    fr.sale_date

FROM farm_revenue fr

LEFT JOIN crops c
    ON fr.crop_id = c.crop_id

WHERE fr.farm_id = 1

ORDER BY fr.sale_date DESC;


-- =====================================================
-- 18. GET TOTAL REVENUE
-- =====================================================

SELECT

    COALESCE(
        SUM(total_amount),
        0
    ) AS total_revenue

FROM farm_revenue

WHERE farm_id = 1;


-- =====================================================
-- 19. GET FARM PROFIT
-- =====================================================

SELECT

    (
        SELECT COALESCE(
            SUM(total_amount),
            0
        )

        FROM farm_revenue

        WHERE farm_id = 1

    )

    -

    (
        SELECT COALESCE(
            SUM(amount),
            0
        )

        FROM farm_expenses

        WHERE farm_id = 1

    )

    AS estimated_profit;


-- =====================================================
-- 20. GET FARM ANALYTICS
-- =====================================================

SELECT

    period_start,

    period_end,

    crop_health_score,

    total_yield_kg,

    total_expenses,

    total_revenue,

    profit,

    water_used_liters,

    water_saved_percentage

FROM farm_analytics

WHERE farm_id = 1

ORDER BY period_end DESC;


-- =====================================================
-- 21. GET UNREAD ALERTS
-- =====================================================

SELECT

    alert_id,

    alert_type,

    title,

    message,

    severity,

    created_at

FROM alerts

WHERE farm_id = 1

AND is_read = FALSE

ORDER BY created_at DESC;


-- =====================================================
-- 22. MARK ALERT AS READ
-- =====================================================

UPDATE alerts

SET is_read = TRUE

WHERE alert_id = 1;


-- =====================================================
-- 23. GET CROP RECOMMENDATIONS
-- =====================================================

SELECT

    cr.recommendation_id,

    f.field_name,

    c.crop_name,

    cr.nitrogen,

    cr.phosphorus,

    cr.potassium,

    cr.ph,

    cr.temperature,

    cr.humidity,

    cr.rainfall,

    cr.confidence,

    cr.model_version,

    cr.created_at

FROM crop_recommendations cr

JOIN fields f
    ON cr.field_id = f.field_id

LEFT JOIN crops c
    ON cr.recommended_crop_id = c.crop_id

WHERE f.farm_id = 1

ORDER BY cr.created_at DESC;


-- =====================================================
-- 24. GET AI MODEL PERFORMANCE
-- =====================================================

SELECT

    model_name,

    model_version,

    AVG(confidence)
        AS average_confidence,

    AVG(execution_time_ms)
        AS average_execution_time_ms,

    COUNT(*)
        AS prediction_count

FROM ai_model_logs

GROUP BY

    model_name,

    model_version

ORDER BY

    prediction_count DESC;


-- =====================================================
-- 25. DASHBOARD SUMMARY
-- =====================================================

SELECT

    f.farm_name,

    f.area_hectares,

    (
        SELECT AVG(ch.health_score)

        FROM crop_health ch

        JOIN field_crops fc
            ON ch.field_crop_id =
               fc.field_crop_id

        JOIN fields fld
            ON fc.field_id =
               fld.field_id

        WHERE fld.farm_id =
              f.farm_id

    ) AS average_crop_health,

    (
        SELECT AVG(sd.moisture)

        FROM soil_data sd

        JOIN fields fld
            ON sd.field_id =
               fld.field_id

        WHERE fld.farm_id =
              f.farm_id

    ) AS average_soil_moisture,

    (
        SELECT SUM(fc.expected_yield)

        FROM field_crops fc

        JOIN fields fld
            ON fc.field_id =
               fld.field_id

        WHERE fld.farm_id =
              f.farm_id

        AND fc.status =
              'growing'

    ) AS expected_total_yield

FROM farms f

WHERE f.farm_id = 1;


-- =====================================================
-- END OF QUERIES
-- =====================================================
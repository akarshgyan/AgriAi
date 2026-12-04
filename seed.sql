-- =====================================================
-- AGRIAI DATABASE — DEMO DATA
-- File: database/seed.sql
--
-- Purpose:
-- Populate the database with realistic demo data.
--
-- Run AFTER schema.sql
-- =====================================================


-- =====================================================
-- 01. DEMO USER
-- =====================================================

INSERT INTO users (
    full_name,
    email,
    password_hash,
    role
)
VALUES (
    'Demo Farmer',
    'farmer@agriai.demo',
    '$2b$12$demo_password_hash_replace_in_production',
    'farmer'
)
ON CONFLICT (email) DO NOTHING;


-- =====================================================
-- 02. DEMO FARM
-- =====================================================

INSERT INTO farms (
    user_id,
    farm_name,
    location,
    latitude,
    longitude,
    area_hectares,
    soil_type
)
SELECT
    user_id,
    'Green Valley Farm',
    'Tamil Nadu, India',
    11.0168,
    76.9558,
    24.80,
    'Loamy'
FROM users
WHERE email = 'farmer@agriai.demo'
AND NOT EXISTS (
    SELECT 1
    FROM farms
    WHERE farm_name = 'Green Valley Farm'
);


-- =====================================================
-- 03. DEMO FIELDS
-- =====================================================

INSERT INTO fields (
    farm_id,
    field_name,
    area_hectares,
    soil_type,
    irrigation_type
)
SELECT
    farm_id,
    'North Field',
    8.20,
    'Loamy',
    'Drip Irrigation'
FROM farms
WHERE farm_name = 'Green Valley Farm'
AND NOT EXISTS (
    SELECT 1
    FROM fields
    WHERE field_name = 'North Field'
);


INSERT INTO fields (
    farm_id,
    field_name,
    area_hectares,
    soil_type,
    irrigation_type
)
SELECT
    farm_id,
    'East Field',
    7.40,
    'Loamy',
    'Sprinkler'
FROM farms
WHERE farm_name = 'Green Valley Farm'
AND NOT EXISTS (
    SELECT 1
    FROM fields
    WHERE field_name = 'East Field'
);


INSERT INTO fields (
    farm_id,
    field_name,
    area_hectares,
    soil_type,
    irrigation_type
)
SELECT
    farm_id,
    'South Field',
    9.20,
    'Clay Loam',
    'Drip Irrigation'
FROM farms
WHERE farm_name = 'Green Valley Farm'
AND NOT EXISTS (
    SELECT 1
    FROM fields
    WHERE field_name = 'South Field'
);


-- =====================================================
-- 04. CROPS
-- =====================================================

INSERT INTO crops (
    crop_name,
    scientific_name,
    crop_category,
    optimal_ph_min,
    optimal_ph_max
)
VALUES
(
    'Wheat',
    'Triticum aestivum',
    'Cereal',
    6.0,
    7.5
),
(
    'Rice',
    'Oryza sativa',
    'Cereal',
    5.5,
    7.0
),
(
    'Maize',
    'Zea mays',
    'Cereal',
    5.8,
    7.0
),
(
    'Cotton',
    'Gossypium',
    'Cash Crop',
    5.5,
    8.0
),
(
    'Tomato',
    'Solanum lycopersicum',
    'Vegetable',
    5.5,
    7.0
),
(
    'Groundnut',
    'Arachis hypogaea',
    'Oilseed',
    6.0,
    7.0
)
ON CONFLICT DO NOTHING;


-- =====================================================
-- 05. FIELD CROPS
-- =====================================================

INSERT INTO field_crops (
    field_id,
    crop_id,
    planting_date,
    expected_harvest_date,
    expected_yield,
    actual_yield,
    status
)
SELECT
    f.field_id,
    c.crop_id,
    CURRENT_DATE - INTERVAL '75 days',
    CURRENT_DATE + INTERVAL '45 days',
    7.80,
    NULL,
    'growing'
FROM fields f
JOIN crops c
    ON c.crop_name = 'Wheat'
WHERE f.field_name = 'North Field'
AND NOT EXISTS (
    SELECT 1
    FROM field_crops fc
    WHERE fc.field_id = f.field_id
);


INSERT INTO field_crops (
    field_id,
    crop_id,
    planting_date,
    expected_harvest_date,
    expected_yield,
    actual_yield,
    status
)
SELECT
    f.field_id,
    c.crop_id,
    CURRENT_DATE - INTERVAL '60 days',
    CURRENT_DATE + INTERVAL '55 days',
    8.60,
    NULL,
    'growing'
FROM fields f
JOIN crops c
    ON c.crop_name = 'Rice'
WHERE f.field_name = 'East Field'
AND NOT EXISTS (
    SELECT 1
    FROM field_crops fc
    WHERE fc.field_id = f.field_id
);


INSERT INTO field_crops (
    field_id,
    crop_id,
    planting_date,
    expected_harvest_date,
    expected_yield,
    actual_yield,
    status
)
SELECT
    f.field_id,
    c.crop_id,
    CURRENT_DATE - INTERVAL '45 days',
    CURRENT_DATE + INTERVAL '70 days',
    6.90,
    NULL,
    'growing'
FROM fields f
JOIN crops c
    ON c.crop_name = 'Maize'
WHERE f.field_name = 'South Field'
AND NOT EXISTS (
    SELECT 1
    FROM field_crops fc
    WHERE fc.field_id = f.field_id
);


-- =====================================================
-- 06. SOIL DATA
-- =====================================================

INSERT INTO soil_data (
    field_id,
    nitrogen,
    phosphorus,
    potassium,
    ph,
    moisture,
    temperature
)
SELECT
    field_id,
    72,
    48,
    61,
    6.7,
    68,
    27.2
FROM fields
WHERE field_name = 'North Field'
AND NOT EXISTS (
    SELECT 1
    FROM soil_data sd
    WHERE sd.field_id = fields.field_id
);


INSERT INTO soil_data (
    field_id,
    nitrogen,
    phosphorus,
    potassium,
    ph,
    moisture,
    temperature
)
SELECT
    field_id,
    66,
    52,
    58,
    6.4,
    71,
    26.8
FROM fields
WHERE field_name = 'East Field'
AND NOT EXISTS (
    SELECT 1
    FROM soil_data sd
    WHERE sd.field_id = fields.field_id
);


INSERT INTO soil_data (
    field_id,
    nitrogen,
    phosphorus,
    potassium,
    ph,
    moisture,
    temperature
)
SELECT
    field_id,
    78,
    43,
    65,
    6.8,
    63,
    27.5
FROM fields
WHERE field_name = 'South Field'
AND NOT EXISTS (
    SELECT 1
    FROM soil_data sd
    WHERE sd.field_id = fields.field_id
);


-- =====================================================
-- 07. WEATHER
-- =====================================================

INSERT INTO weather_data (
    farm_id,
    temperature,
    humidity,
    rainfall,
    wind_speed,
    weather_condition,
    forecast_date
)
SELECT
    farm_id,
    27,
    64,
    1.2,
    12,
    'Clear',
    CURRENT_DATE
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO weather_data (
    farm_id,
    temperature,
    humidity,
    rainfall,
    wind_speed,
    weather_condition,
    forecast_date
)
SELECT
    farm_id,
    26,
    69,
    4.5,
    10,
    'Partly Cloudy',
    CURRENT_DATE + INTERVAL '1 day'
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO weather_data (
    farm_id,
    temperature,
    humidity,
    rainfall,
    wind_speed,
    weather_condition,
    forecast_date
)
SELECT
    farm_id,
    25,
    75,
    12.0,
    14,
    'Light Rain',
    CURRENT_DATE + INTERVAL '2 days'
FROM farms
WHERE farm_name = 'Green Valley Farm';


-- =====================================================
-- 08. CROP HEALTH
-- =====================================================

INSERT INTO crop_health (
    field_crop_id,
    health_score,
    disease_name,
    disease_probability,
    recommendation
)
SELECT
    fc.field_crop_id,
    94,
    'No significant disease detected',
    3.2,
    'Continue current crop management practices.'
FROM field_crops fc
JOIN fields f
    ON fc.field_id = f.field_id
WHERE f.field_name = 'North Field';


INSERT INTO crop_health (
    field_crop_id,
    health_score,
    disease_name,
    disease_probability,
    recommendation
)
SELECT
    fc.field_crop_id,
    91,
    'No significant disease detected',
    4.7,
    'Maintain current irrigation and nutrient schedule.'
FROM field_crops fc
JOIN fields f
    ON fc.field_id = f.field_id
WHERE f.field_name = 'East Field';


-- =====================================================
-- 09. IRRIGATION
-- =====================================================

INSERT INTO irrigation_records (
    field_id,
    soil_moisture,
    water_required_liters,
    water_used_liters,
    irrigation_status,
    ai_recommendation,
    scheduled_at
)
SELECT
    field_id,
    68,
    4200,
    3400,
    'optimized',
    'Delay irrigation by 6 hours. Soil moisture is currently optimal.',
    CURRENT_TIMESTAMP + INTERVAL '6 hours'
FROM fields
WHERE field_name = 'North Field';


INSERT INTO irrigation_records (
    field_id,
    soil_moisture,
    water_required_liters,
    water_used_liters,
    irrigation_status,
    ai_recommendation,
    scheduled_at
)
SELECT
    field_id,
    61,
    5100,
    4600,
    'scheduled',
    'Irrigation recommended tomorrow morning.',
    CURRENT_TIMESTAMP + INTERVAL '12 hours'
FROM fields
WHERE field_name = 'East Field';


-- =====================================================
-- 10. MARKET PRICES
-- =====================================================

INSERT INTO market_prices (
    crop_id,
    market_name,
    location,
    price_per_kg,
    price_change_percentage,
    recorded_date
)
SELECT
    crop_id,
    'Coimbatore Agricultural Market',
    'Coimbatore',
    31.50,
    3.80,
    CURRENT_DATE
FROM crops
WHERE crop_name = 'Wheat';


INSERT INTO market_prices (
    crop_id,
    market_name,
    location,
    price_per_kg,
    price_change_percentage,
    recorded_date
)
SELECT
    crop_id,
    'Coimbatore Agricultural Market',
    'Coimbatore',
    42.00,
    2.10,
    CURRENT_DATE
FROM crops
WHERE crop_name = 'Rice';


INSERT INTO market_prices (
    crop_id,
    market_name,
    location,
    price_per_kg,
    price_change_percentage,
    recorded_date
)
SELECT
    crop_id,
    'Coimbatore Agricultural Market',
    'Coimbatore',
    28.75,
    -1.40,
    CURRENT_DATE
FROM crops
WHERE crop_name = 'Maize';


INSERT INTO market_prices (
    crop_id,
    market_name,
    location,
    price_per_kg,
    price_change_percentage,
    recorded_date
)
SELECT
    crop_id,
    'Coimbatore Agricultural Market',
    'Coimbatore',
    87.50,
    4.60,
    CURRENT_DATE
FROM crops
WHERE crop_name = 'Cotton';


-- =====================================================
-- 11. FARM EXPENSES
-- =====================================================

INSERT INTO farm_expenses (
    farm_id,
    category,
    description,
    amount,
    expense_date
)
SELECT
    farm_id,
    'Seeds',
    'Wheat seeds',
    18500,
    CURRENT_DATE - INTERVAL '45 days'
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO farm_expenses (
    farm_id,
    category,
    description,
    amount,
    expense_date
)
SELECT
    farm_id,
    'Fertilizer',
    'NPK fertilizer',
    24300,
    CURRENT_DATE - INTERVAL '30 days'
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO farm_expenses (
    farm_id,
    category,
    description,
    amount,
    expense_date
)
SELECT
    farm_id,
    'Irrigation',
    'Water and irrigation maintenance',
    8900,
    CURRENT_DATE - INTERVAL '15 days'
FROM farms
WHERE farm_name = 'Green Valley Farm';


-- =====================================================
-- 12. FARM REVENUE
-- =====================================================

INSERT INTO farm_revenue (
    farm_id,
    crop_id,
    quantity_kg,
    price_per_kg,
    total_amount,
    sale_date
)
SELECT
    f.farm_id,
    c.crop_id,
    2500,
    31.50,
    78750,
    CURRENT_DATE - INTERVAL '20 days'
FROM farms f
JOIN crops c
    ON c.crop_name = 'Wheat'
WHERE f.farm_name = 'Green Valley Farm';


-- =====================================================
-- 13. FARM ANALYTICS
-- =====================================================

INSERT INTO farm_analytics (
    farm_id,
    period_start,
    period_end,
    crop_health_score,
    total_yield_kg,
    total_expenses,
    total_revenue,
    profit,
    water_used_liters,
    water_saved_percentage
)
SELECT
    farm_id,
    CURRENT_DATE - INTERVAL '30 days',
    CURRENT_DATE,
    94,
    2500,
    51700,
    78750,
    27050,
    184000,
    18
FROM farms
WHERE farm_name = 'Green Valley Farm';


-- =====================================================
-- 14. ALERTS
-- =====================================================

INSERT INTO alerts (
    farm_id,
    alert_type,
    title,
    message,
    severity,
    is_read
)
SELECT
    farm_id,
    'irrigation',
    'Irrigation reminder',
    'Field B will need water tomorrow morning.',
    'warning',
    FALSE
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO alerts (
    farm_id,
    alert_type,
    title,
    message,
    severity,
    is_read
)
SELECT
    farm_id,
    'crop_health',
    'Crop health improved',
    'Wheat field health increased by 4.2%.',
    'success',
    FALSE
FROM farms
WHERE farm_name = 'Green Valley Farm';


INSERT INTO alerts (
    farm_id,
    alert_type,
    title,
    message,
    severity,
    is_read
)
SELECT
    farm_id,
    'market',
    'Market update',
    'Wheat prices increased by 3.8% today.',
    'info',
    FALSE
FROM farms
WHERE farm_name = 'Green Valley Farm';


-- =====================================================
-- 15. AI MODEL LOG
-- =====================================================

INSERT INTO ai_model_logs (
    model_name,
    model_version,
    input_data,
    prediction,
    confidence,
    execution_time_ms
)
VALUES (
    'crop_recommendation',
    '1.0.0',
    '{
        "nitrogen": 72,
        "phosphorus": 48,
        "potassium": 61,
        "ph": 6.7,
        "temperature": 27.2,
        "humidity": 64,
        "rainfall": 1.2
    }',
    '{
        "recommended_crop": "Wheat",
        "confidence": 94.2
    }',
    94.2,
    42.6
);


-- =====================================================
-- SEED COMPLETE
-- =====================================================
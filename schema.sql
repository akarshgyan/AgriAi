-- =====================================================
-- AGRIAI DATABASE
-- File: database/schema.sql
--
-- Purpose:
-- Create the complete AgriAI database structure.
--
-- Database:
-- PostgreSQL
-- =====================================================


-- =====================================================
-- 01. USERS
-- =====================================================

CREATE TABLE IF NOT EXISTS users (

    user_id SERIAL PRIMARY KEY,

    full_name VARCHAR(150) NOT NULL,

    email VARCHAR(150) UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    role VARCHAR(50) DEFAULT 'farmer',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =====================================================
-- 02. FARMS
-- =====================================================

CREATE TABLE IF NOT EXISTS farms (

    farm_id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    farm_name VARCHAR(150) NOT NULL,

    location VARCHAR(255),

    latitude DECIMAL(10, 7),

    longitude DECIMAL(10, 7),

    area_hectares DECIMAL(10, 2),

    soil_type VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_farm_user

        FOREIGN KEY (user_id)

        REFERENCES users(user_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 03. FIELDS
-- =====================================================

CREATE TABLE IF NOT EXISTS fields (

    field_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    field_name VARCHAR(150) NOT NULL,

    area_hectares DECIMAL(10, 2),

    soil_type VARCHAR(100),

    irrigation_type VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_field_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 04. SOIL DATA
-- =====================================================

CREATE TABLE IF NOT EXISTS soil_data (

    soil_id SERIAL PRIMARY KEY,

    field_id INTEGER NOT NULL,

    nitrogen DECIMAL(10, 2),

    phosphorus DECIMAL(10, 2),

    potassium DECIMAL(10, 2),

    ph DECIMAL(4, 2),

    moisture DECIMAL(5, 2),

    temperature DECIMAL(5, 2),

    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_soil_field

        FOREIGN KEY (field_id)

        REFERENCES fields(field_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 05. CROPS
-- =====================================================

CREATE TABLE IF NOT EXISTS crops (

    crop_id SERIAL PRIMARY KEY,

    crop_name VARCHAR(100) NOT NULL,

    scientific_name VARCHAR(150),

    crop_category VARCHAR(100),

    optimal_ph_min DECIMAL(4, 2),

    optimal_ph_max DECIMAL(4, 2),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =====================================================
-- 06. FIELD CROPS
-- =====================================================

CREATE TABLE IF NOT EXISTS field_crops (

    field_crop_id SERIAL PRIMARY KEY,

    field_id INTEGER NOT NULL,

    crop_id INTEGER NOT NULL,

    planting_date DATE,

    expected_harvest_date DATE,

    expected_yield DECIMAL(12, 2),

    actual_yield DECIMAL(12, 2),

    status VARCHAR(50) DEFAULT 'growing',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_field_crop_field

        FOREIGN KEY (field_id)

        REFERENCES fields(field_id)

        ON DELETE CASCADE,

    CONSTRAINT fk_field_crop_crop

        FOREIGN KEY (crop_id)

        REFERENCES crops(crop_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 07. CROP RECOMMENDATIONS
-- =====================================================

CREATE TABLE IF NOT EXISTS crop_recommendations (

    recommendation_id SERIAL PRIMARY KEY,

    field_id INTEGER NOT NULL,

    recommended_crop_id INTEGER,

    nitrogen DECIMAL(10, 2),

    phosphorus DECIMAL(10, 2),

    potassium DECIMAL(10, 2),

    ph DECIMAL(4, 2),

    temperature DECIMAL(5, 2),

    humidity DECIMAL(5, 2),

    rainfall DECIMAL(8, 2),

    confidence DECIMAL(5, 2),

    model_version VARCHAR(50),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_recommendation_field

        FOREIGN KEY (field_id)

        REFERENCES fields(field_id)

        ON DELETE CASCADE,

    CONSTRAINT fk_recommendation_crop

        FOREIGN KEY (recommended_crop_id)

        REFERENCES crops(crop_id)

        ON DELETE SET NULL

);


-- =====================================================
-- 08. CROP HEALTH
-- =====================================================

CREATE TABLE IF NOT EXISTS crop_health (

    health_id SERIAL PRIMARY KEY,

    field_crop_id INTEGER NOT NULL,

    health_score DECIMAL(5, 2),

    disease_name VARCHAR(150),

    disease_probability DECIMAL(5, 2),

    image_path TEXT,

    model_version VARCHAR(50),

    recommendation TEXT,

    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_health_field_crop

        FOREIGN KEY (field_crop_id)

        REFERENCES field_crops(field_crop_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 09. WEATHER DATA
-- =====================================================

CREATE TABLE IF NOT EXISTS weather_data (

    weather_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    temperature DECIMAL(5, 2),

    humidity DECIMAL(5, 2),

    rainfall DECIMAL(8, 2),

    wind_speed DECIMAL(7, 2),

    weather_condition VARCHAR(100),

    forecast_date DATE,

    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_weather_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 10. IRRIGATION
-- =====================================================

CREATE TABLE IF NOT EXISTS irrigation_records (

    irrigation_id SERIAL PRIMARY KEY,

    field_id INTEGER NOT NULL,

    soil_moisture DECIMAL(5, 2),

    water_required_liters DECIMAL(12, 2),

    water_used_liters DECIMAL(12, 2),

    irrigation_status VARCHAR(50),

    ai_recommendation TEXT,

    scheduled_at TIMESTAMP,

    completed_at TIMESTAMP,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_irrigation_field

        FOREIGN KEY (field_id)

        REFERENCES fields(field_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 11. MARKET PRICES
-- =====================================================

CREATE TABLE IF NOT EXISTS market_prices (

    market_price_id SERIAL PRIMARY KEY,

    crop_id INTEGER NOT NULL,

    market_name VARCHAR(150),

    location VARCHAR(150),

    price_per_kg DECIMAL(10, 2),

    price_change_percentage DECIMAL(6, 2),

    recorded_date DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_market_crop

        FOREIGN KEY (crop_id)

        REFERENCES crops(crop_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 12. FARM EXPENSES
-- =====================================================

CREATE TABLE IF NOT EXISTS farm_expenses (

    expense_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    category VARCHAR(100),

    description TEXT,

    amount DECIMAL(12, 2),

    expense_date DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_expense_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 13. FARM REVENUE
-- =====================================================

CREATE TABLE IF NOT EXISTS farm_revenue (

    revenue_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    crop_id INTEGER,

    quantity_kg DECIMAL(12, 2),

    price_per_kg DECIMAL(10, 2),

    total_amount DECIMAL(14, 2),

    sale_date DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_revenue_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE,

    CONSTRAINT fk_revenue_crop

        FOREIGN KEY (crop_id)

        REFERENCES crops(crop_id)

        ON DELETE SET NULL

);


-- =====================================================
-- 14. FARM ANALYTICS
-- =====================================================

CREATE TABLE IF NOT EXISTS farm_analytics (

    analytics_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    period_start DATE,

    period_end DATE,

    crop_health_score DECIMAL(5, 2),

    total_yield_kg DECIMAL(14, 2),

    total_expenses DECIMAL(14, 2),

    total_revenue DECIMAL(14, 2),

    profit DECIMAL(14, 2),

    water_used_liters DECIMAL(14, 2),

    water_saved_percentage DECIMAL(6, 2),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_analytics_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 15. ALERTS
-- =====================================================

CREATE TABLE IF NOT EXISTS alerts (

    alert_id SERIAL PRIMARY KEY,

    farm_id INTEGER NOT NULL,

    alert_type VARCHAR(50),

    title VARCHAR(200) NOT NULL,

    message TEXT,

    severity VARCHAR(30) DEFAULT 'info',

    is_read BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_alert_farm

        FOREIGN KEY (farm_id)

        REFERENCES farms(farm_id)

        ON DELETE CASCADE

);


-- =====================================================
-- 16. AI MODEL LOGS
-- =====================================================

CREATE TABLE IF NOT EXISTS ai_model_logs (

    log_id SERIAL PRIMARY KEY,

    model_name VARCHAR(150),

    model_version VARCHAR(50),

    input_data JSONB,

    prediction JSONB,

    confidence DECIMAL(5, 2),

    execution_time_ms DECIMAL(12, 3),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =====================================================
-- INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_farms_user
ON farms(user_id);


CREATE INDEX IF NOT EXISTS idx_fields_farm
ON fields(farm_id);


CREATE INDEX IF NOT EXISTS idx_soil_field
ON soil_data(field_id);


CREATE INDEX IF NOT EXISTS idx_field_crops_field
ON field_crops(field_id);


CREATE INDEX IF NOT EXISTS idx_weather_farm
ON weather_data(farm_id);


CREATE INDEX IF NOT EXISTS idx_alerts_farm
ON alerts(farm_id);


CREATE INDEX IF NOT EXISTS idx_market_crop
ON market_prices(crop_id);


-- =====================================================
-- DATABASE COMPLETE
-- =====================================================
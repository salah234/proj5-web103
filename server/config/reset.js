import dotenv from 'dotenv'
dotenv.config();
import { pool } from './database.js'


export const createCarTable = async () => {
    try { 
        await pool.query(`
        CREATE TABLE IF NOT EXISTS cars (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            base_price NUMERIC(10, 2) NOT NULL,
            total_price NUMERIC(10, 2) DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        await pool.query(`
            ALTER TABLE cars
            ADD COLUMN IF NOT EXISTS wheels VARCHAR(50) DEFAULT 'Standard',
            ADD COLUMN IF NOT EXISTS roof VARCHAR(50) DEFAULT 'Standard',
            ADD COLUMN IF NOT EXISTS exterior VARCHAR(50) DEFAULT 'Maroon';
        `)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS car_features (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL, 
                description TEXT,
                UNIQUE (name)
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS car_feature_options (
                id SERIAL PRIMARY KEY,
                feature_id INTEGER REFERENCES car_features(id) ON DELETE CASCADE,
                name VARCHAR(100),
                price_adjust NUMERIC(10, 2) DEFAULT 0
            )
        `);
        await pool.query(`
            CREATE TABLE IF NOT EXISTS car_filtered (
                id SERIAL PRIMARY KEY,
                car_id INTEGER REFERENCES cars(id) ON DELETE CASCADE ON UPDATE CASCADE,
                feature_id INTEGER REFERENCES car_features(id) ON DELETE CASCADE ON UPDATE CASCADE,
                option_id INTEGER REFERENCES car_feature_options(id) ON DELETE CASCADE ON UPDATE CASCADE,
                UNIQUE (car_id, feature_id)
                )
        `);
        await pool.query(`
            ALTER TABLE cars ADD COLUMN IF NOT EXISTS options JSONB DEFAULT '{}';
        `)
        console.log(`All car tables created or exists`);
    } catch (err) {
        console.error('Error making tables', err);
    }

};

export const priceAdjustChange = async () => {
    try {
        const triggerFuncQuery = `
            CREATE OR REPLACE FUNCTION change_car_price()
            RETURNS TRIGGER AS $$
            DECLARE
                wheel_price NUMERIC := 0;
                roof_price NUMERIC := 0;
                exterior_price NUMERIC := 0;
            BEGIN
                -- Wheels pricing
                IF NEW.wheels = 'Standard' THEN
                    wheel_price := 0;
                ELSIF NEW.wheels = 'Alloy' THEN
                    wheel_price := 1500;
                ELSIF NEW.wheels = 'Sport' THEN
                    wheel_price := 2000;
                END IF;

                -- Roof pricing
                IF NEW.roof = 'Standard' THEN
                    roof_price := 0;
                ELSIF NEW.roof = 'Sunroof' THEN
                    roof_price := 1500;
                ELSIF NEW.roof = 'Panoramic' THEN
                    roof_price := 2500;
                END IF;

                -- Exterior pricing
                IF NEW.exterior = 'Maroon' THEN
                    exterior_price := 0;
                ELSIF NEW.exterior = 'Red' THEN
                    exterior_price := 500;
                ELSIF NEW.exterior = 'Green' THEN
                    exterior_price := 700;
                END IF;

                -- Update total_price
                NEW.total_price := NEW.base_price + wheel_price + roof_price + exterior_price;
                NEW.updated_at := NOW();

                RETURN NEW;
            END;
            $$ LANGUAGE plpgsql;
            `;
            await pool.query(triggerFuncQuery);
            const triggerQuery = `
                DROP TRIGGER IF EXISTS car_price_trigger ON cars;

                CREATE TRIGGER car_price_trigger
                BEFORE INSERT OR UPDATE ON cars
                FOR EACH ROW
                EXECUTE FUNCTION change_car_price();
            `;

            await pool.query(triggerQuery);
            console.log('Trigger and Function Executed')

        } catch (err) {
            console.error('Error Trigger: ', err)
        }

};

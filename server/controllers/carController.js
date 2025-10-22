// Controllers handle logic for each API route
// CRUD operations is done in Controllers

import { pool } from '../config/database.js'
// POST REQUEST /cars
export const createCar = async (req, res) => {
    const {name, base_price, wheels, roof, exterior} = req.body
    try {
        const createQuery = `
            INSERT INTO cars (name, base_price, wheels, roof, exterior)
            VALUES ($1, $2, $3, $4, $5) RETURNING *

        `
        const values = [name, base_price, wheels, roof, exterior]
        const result = await pool.query(createQuery, values)
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({error: 'Error creation'});
    }
};

// GET REQUEST /cars
export const getAllCars = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM cars')
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Error fetching cars' });

    }

}

// GET REQUEST /cars/:carID
export const getCarByID = async (req, res) => {
    const { carID } = req.params;
    try {
        const result = await pool.query('SELECT * FROM cars WHERE id = $1', [carID])
        if (result.rows.length === 0) return res.status(404).json({ error: 'Car not found' });
        res.json(result.rows[0])

    } catch (err) {
        res.status(500).json({ error: 'Error fetching car' });
    }
}

// PATCH /cars/:carID
// PATCH /cars/:carID
export const patchUpdateCar = async (req, res) => {
    const { carID } = req.params;
    const { name, base_price, options } = req.body;
  
    try {
      const wheelPrices = { Standard: 0, Alloy: 1500, Sport: 2000 };
      const roofPrices = { Standard: 0, Sunroof: 1500, Panoramic: 2500 };
      const exteriorPrices = { Maroon: 0, Red: 500, Green: 700 };
  
      // Get options
      const wheels = options?.wheels || 'Standard';
      const roof = options?.roof || 'Standard';
      const exterior = options?.exterior || 'Maroon';
  
      // Calculate total price
      const total_price =
        Number(base_price || 0) +
        (wheelPrices[wheels] || 0) +
        (roofPrices[roof] || 0) +
        (exteriorPrices[exterior] || 0);
  
      const fields = [];
      const values = [];
      let idx = 1;
  
      if (name !== undefined) {
        fields.push(`name=$${idx}`);
        values.push(name);
        idx++;
      }
  
      if (base_price !== undefined) {
        fields.push(`base_price=$${idx}`);
        values.push(base_price);
        idx++;
      }
  
      // Always update options
      fields.push(`options=$${idx}`);
      values.push(options || {});
      idx++;
  
      // Always update total_price
      fields.push(`total_price=$${idx}`);
      values.push(total_price);
      idx++;
  
      values.push(carID);
  
      const query = `
        UPDATE cars
        SET ${fields.join(', ')}, updated_at=NOW()
        WHERE id=$${idx}
        RETURNING *
      `;
  
      const result = await pool.query(query, values);
  
      if (result.rows.length === 0)
        return res.status(404).json({ error: 'Car not found' });
  
      res.json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Error updating car' });
    }
  };
  


// DELETE 
export const deleteCar = async (req, res) => {
    const { carID } = req.params;
    try {
      const result = await pool.query('DELETE FROM cars WHERE id = $1 RETURNING *', [carID]);
      if (result.rows.length === 0) return res.status(404).json({ error: 'Car not found' });
      res.json({ message: 'Car deleted successfully', car: result.rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Error deleting car' });
    }
  };
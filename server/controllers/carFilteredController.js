import { pool } from '../config/database.js'

// POST REQUEST /car_filtered 
export const createCarFeatures = async (req, res) => {
  const selections = req.body; // [{ car_id, feature_id, option_id }, ...]
  try {
    const insertPromises = selections.map(sel => 
      pool.query(`
        INSERT INTO car_filtered (car_id, feature_id, option_id)
        VALUES ($1, $2, $3)
        ON CONFLICT (car_id, feature_id) DO UPDATE
        SET option_id = EXCLUDED.option_id
      `, [sel.car_id, sel.feature_id, sel.option_id])
    );

    await Promise.all(insertPromises);
    res.json({ message: 'Features updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error updating features' });
  }
};

// GET REQUEST /car_filtered/:carID
export const getCarFeatures = async (req, res) => {
  const { carID } = req.params;
  try {
    const result = await pool.query(`
      SELECT cf.id, f.name as feature_name, o.name as option_name, o.price_adjust
      FROM car_filtered cf
      JOIN car_features f ON cf.feature_id = f.id
      JOIN car_feature_options o ON cf.option_id = o.id
      WHERE cf.car_id = $1
    `, [carID]);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching car features' });
  }
};

// DELETE REQUEST /car_filtered/:id
export const deleteCarFeature = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM car_filtered WHERE id=$1 RETURNING *', [id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Feature mapping not found' });
    res.json({ message: 'Feature mapping deleted', mapping: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting feature mapping' });
  }
};

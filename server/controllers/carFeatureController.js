import { pool } from '../config/database.js'
// POST REQUEST /features
export const createFeature = async (req, res) => {
  const { name, description } = req.body;
  try {
    const query = `
      INSERT INTO car_features (name, description)
      VALUES ($1, $2)
      RETURNING *
    `;
    const result = await pool.query(query, [name, description]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creating feature' });
  }
};

// GET REQUEST /features
export const getAllFeatures = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM car_features');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching features' });
  }
};

// GET REQUEST /features/:featureID
export const getFeatureByID = async (req, res) => {
  const { featureID } = req.params;
  try {
    const result = await pool.query('SELECT * FROM car_features WHERE id=$1', [featureID]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Feature not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching feature' });
  }
};

// PATCH REQUEST /features/:featureID
export const patchFeature = async (req, res) => {
  const { featureID } = req.params;
  const { name, description } = req.body;
  try {
    const fields = [];
    const values = [];
    let idx = 1;
    if (name !== undefined) { fields.push(`name=$${idx}`); values.push(name); idx++; }
    if (description !== undefined) { fields.push(`description=$${idx}`); values.push(description); idx++; }
    if (!fields.length) return res.status(400).json({ error: 'No fields to update' });

    values.push(featureID);
    const query = `UPDATE car_features SET ${fields.join(', ')}, updated_at=NOW() WHERE id=$${idx} RETURNING *`;
    const result = await pool.query(query, values);
    if (!result.rows.length) return res.status(404).json({ error: 'Feature not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error updating feature' });
  }
};

// DELETE REQUEST /features/:featureID
export const deleteFeature = async (req, res) => {
  const { featureID } = req.params;
  try {
    const result = await pool.query('DELETE FROM car_features WHERE id=$1 RETURNING *', [featureID]);
    if (!result.rows.length) return res.status(404).json({ error: 'Feature not found' });
    res.json({ message: 'Feature deleted', feature: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting feature' });
  }
};

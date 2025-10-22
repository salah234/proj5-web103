import { pool } from '../config/database.js'
// POST REQUEST /options
export const createOption = async (req, res) => {
  const { feature_id, name, price_adjust } = req.body;
  try {
    const query = `
      INSERT INTO car_feature_options (feature_id, name, price_adjust)
      VALUES ($1, $2, $3) RETURNING *
    `;
    const result = await pool.query(query, [feature_id, name, price_adjust || 0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creating option' });
  }
};

// GET REQUEST /options
export const getAllOptions = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM car_feature_options');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching options' });
  }
};

// GET REQUEST BY ID /options/:optionID
export const getOptionByID = async (req, res) => {
  const { optionID } = req.params;
  try {
    const result = await pool.query('SELECT * FROM car_feature_options WHERE id=$1', [optionID]);
    if (!result.rows.length) return res.status(404).json({ error: 'Option not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error fetching option' });
  }
};

// PATCH REQUEST /options/:optionID
export const patchOption = async (req, res) => {
  const { optionID } = req.params;
  const { name, price_adjust } = req.body;
  try {
    const fields = [];
    const values = [];
    let idx = 1;
    if (name !== undefined) { fields.push(`name=$${idx}`); values.push(name); idx++; }
    if (price_adjust !== undefined) { fields.push(`price_adjust=$${idx}`); values.push(price_adjust); idx++; }
    if (!fields.length) return res.status(400).json({ error: 'No fields to update' });

    values.push(optionID);
    const query = `UPDATE car_feature_options SET ${fields.join(', ')}, updated_at=NOW() WHERE id=$${idx} RETURNING *`;
    const result = await pool.query(query, values);
    if (!result.rows.length) return res.status(404).json({ error: 'Option not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error updating option' });
  }
};

// DELETE REQUEST /options/:optionID
export const deleteOption = async (req, res) => {
  const { optionID } = req.params;
  try {
    const result = await pool.query('DELETE FROM car_feature_options WHERE id=$1 RETURNING *', [optionID]);
    if (!result.rows.length) return res.status(404).json({ error: 'Option not found' });
    res.json({ message: 'Option deleted', option: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error deleting option' });
  }
};

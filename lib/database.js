const { Pool } = require('pg');

// Database connection configuration
const pool = new Pool({
  connectionString: 'postgresql://postgres:saskaware24@saskawaredb.c5ke4w840che.eu-north-1.rds.amazonaws.com/saskawaredb',
  ssl: {
    rejectUnauthorized: false
  }
});

// Function to get all sensor readings in descending order
async function getSensorReadings() {
  try {
    const client = await pool.connect();
    const result = await client.query(`
      SELECT id, "timestamp", reading_type, reading_value, device_id, building_id, unit, register_address, plc_address, category, success, error_message
      FROM public.sensor_readings
      ORDER BY "timestamp" DESC
      LIMIT 5000
    `);
    client.release();
    return result.rows;
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}

module.exports = {
  getSensorReadings
};

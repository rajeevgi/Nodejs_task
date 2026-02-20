const { createConnection } = require('../config/db');

async function insertTest(data) {
  const conn = await createConnection();

  try {
    await conn.beginTransaction();

    // Check duplicate
    const [existing] = await conn.execute(
      `SELECT test_id FROM tests WHERE test_id = ?`,
      [data.test_id]
    );

    if (existing.length > 0) {
      await conn.rollback();
      return { duplicate: true };
    }

    await conn.execute(
      `INSERT INTO tests 
       (test_id, patient_id, clinic_id, test_type, result, created_at)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [
        data.test_id,
        data.patient_id,
        data.clinic_id,
        data.test_type,
        data.result
      ]
    );

    await conn.commit();
    return { success: true };

  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    await conn.end();
  }
}

async function getTestsByClinic(clinic_id) {
  const conn = await createConnection();

  try {
    const [rows] = await conn.execute(
      `SELECT 
        test_id,
        patient_id,
        test_type,
        result
       FROM tests
        WHERE clinic_id = ?`,
      [clinic_id]
    );

    return rows;

  } finally {
    await conn.end();
  }
}

module.exports = {
  insertTest,
  getTestsByClinic
};
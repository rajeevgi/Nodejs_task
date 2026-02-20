const testModel = require('../models/testModel');
const { log } = require('../logger');


// POST /tests
async function createTest(req, res) {
  const requestId = Date.now().toString();
  const endpoint = 'POST /tests';

  const { test_id, patient_id, clinic_id, test_type, result } = req.body;

  // Manual validation
  if (!test_id || !patient_id || !clinic_id || !test_type || !result) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const response = await testModel.insertTest(req.body);

    if (response.duplicate) {
      return res.status(409).json({ error: 'Duplicate test_id' });
    }

    res.status(201).json({ message: 'Test created successfully' });

  } catch (error) {
    log('error', 'Database failure', {
      endpoint,
      requestId,
      error: error.message
    });

    res.status(500).json({ error: 'Internal server error' });
  }
}


// GET /tests?clinic_id=...
async function getTests(req, res) {
  const requestId = Date.now().toString();
  const endpoint = 'GET /tests';

  const { clinic_id } = req.query;

  if (!clinic_id) {
    return res.status(400).json({ error: 'clinic_id query parameter required' });
  }

  try {
    const tests = await testModel.getTestsByClinic(clinic_id);

    if (tests.length === 0) {
      return res.status(404).json({ message: 'No tests found' });
    }

    res.json(tests);

  } catch (error) {
    log('error', 'Fetch failed', {
      endpoint,
      requestId,
      error: error.message
    });

    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  createTest,
  getTests
};
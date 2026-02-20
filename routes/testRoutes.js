const express = require('express');
const router = express.Router();
const testController = require('../controller/testController');

router.post('/', testController.createTest);
router.get('/', testController.getTests);

module.exports = router;
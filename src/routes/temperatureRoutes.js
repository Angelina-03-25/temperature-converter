const express = require('express');
const {
  convertFromParams,
  convertFromBody,
  convertFromQuery,
} = require('../controllers/temperatureController');

const router = express.Router();


router.get('/convert/:value/from/:from/to/:to', convertFromParams);


router.get('/convert', convertFromQuery);


router.post('/convert', convertFromBody);

module.exports = router;
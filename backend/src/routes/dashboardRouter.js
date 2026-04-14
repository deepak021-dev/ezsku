const express = require('express');
const router = express.Router();
// const verifiyadmin = require("../middlewares/verifyadmin")

const { getDashboardCount} = require('../controllers/admin/Dashboardcontrollers');


router.post('/getDashboardCount', getDashboardCount);


module.exports = router;
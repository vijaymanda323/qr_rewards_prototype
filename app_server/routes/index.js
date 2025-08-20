var express = require('express');
var router = express.Router();
const ctrlMain = require("../Controllers/main");

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/get',ctrlMain.index);
router.get('/get/get1',ctrlMain.index1);
module.exports = router;

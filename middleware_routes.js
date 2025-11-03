const express = require('express');
const router = express.Router();

router.get('middle.ejs', (req, res) => {
	res.render('middle.ejs');
});

router.get('middle', (req, res) => {
	res.render('middle.ejs');
});

module.exports = router;
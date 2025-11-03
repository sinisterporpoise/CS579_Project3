const express = require('express');
const app = express();
const middle = require('./middleware_routes.js');
const port = 3000;

app.set ('view engine', 'ejs');
app.use(express.static("public"));

app.get('/', (req, res) => { 
	console.log ('Function executed.');
	res.render ('index', { username: "Guest"});
});

app.default
app.listen(port);

app.routes
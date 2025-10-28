const express = require('express');
const app = express();
const mongoose = require('./db/connection');
require("dotenv").config(); 
const PORT = process.env.PORT


app.listen(PORT, () => {
    console.log(`Express server running at http://localhost:${PORT}`);
});
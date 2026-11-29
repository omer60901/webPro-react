require('dotenv').config();
const mongoose = require("mongoose");
const express = require("express");
const cors = require('cors');
const path = require('path');

const LoggeeMiddleware = require('./middlewares/logger');
const userRoutes = require('./user/userRoutes');
const orderRoutes = require('./order/orderRoutes');

const app = express();

function connectDB() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB is live");
    })
    .catch((err)=>{
        console.log("DB conection trouble:" + err);
        console.log("Retrying in 10 seconds...");
        setTimeout(connectDB, 10000);
    });
}
connectDB();

app.use(cors())
app.use(express.json()); 
app.use(LoggeeMiddleware);

// Use user routes
app.use('/users', userRoutes);
app.use('/orders', orderRoutes);

// In production the server also serves the built React app
const clientDist = path.join(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res, next) => {
    res.sendFile(path.join(clientDist, 'index.html'), (err) => err && next());
});

const port = process.env.PORT || process.env.APP_PORT || 4000;
app.listen(port, () => {
    console.log(`server is on: http://localhost:${port}`);
});


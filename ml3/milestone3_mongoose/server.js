const express = require('express');
const taskRoutes = require('./routes/taskroute');
const connectDB = require('./config/db');

const app = express();

app.use(express.json());
app.use('/api/tasks', taskRoutes);

let errMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
};

app.use(errMiddleware);

const startServer = async () => {
    await connectDB();

    app.listen(3000, () => {
        console.log('Server started on port 3000');
    });
};

startServer();
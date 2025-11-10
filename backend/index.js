const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const AuthRoutes = require('../backend/routes/Auth.routes');
const adminRoutes = require('../backend/routes/Admin.routes');
const metricRoutes = require('../backend/routes/healthMetric.routes.js');
const goalRoutes = require('../backend/routes/goal.routes.js');
const reminderRoutes = require("../backend/routes/reminder.routes.js");
const fitbitRoutes = require("./routes/fitbit.routes");

app.use(express.json());
app.use(cookieParser());

const corsOptions = {
    origin: ["http://localhost:5173"],
    credentials: true,
}

app.use(cors(corsOptions));

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Connected to DataBase")
}).catch(err=> console.log("error connecting DB",err))


app.use('/auth',AuthRoutes);
app.use('/admin',adminRoutes);
app.use('/metric',metricRoutes);
app.use('/goal',goalRoutes);
app.use('/reminders',reminderRoutes);
app.use("/fitbit", fitbitRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`)
})
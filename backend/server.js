require('dotenv').config()

const express = require('express')

const app = express()

app.use(express.json())


const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');
const patientRoutes = require('./routes/patients');
const serviceRoutes = require('./routes/services');

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/services', serviceRoutes);

const pool = require('./db/pool');

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' })
})

app.listen(process.env.PORT || 5000, () => {
    console.log('Server is running on port 5000')
})
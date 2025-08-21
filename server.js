const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Replace with your MongoDB connection string
const mongoURI = 'mongodb+srv://database21:Spamnet12@@cluster0.kfxifza.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// Connect to MongoDB
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Define Booking schema and model
const bookingSchema = new mongoose.Schema({
  from: String,
  to: String,
  date: Date,
  travelClass: String,
  passengers: Number,
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// API endpoint to receive booking data
app.post('/api/bookings', async (req, res) => {
  const { from, to, date, travelClass, passengers } = req.body;

  if (!from || !to || !date || !travelClass || !passengers) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const newBooking = new Booking({
      from,
      to,
      date,
      travelClass,
      passengers
    });

    await newBooking.save();

    res.status(201).json({ message: 'Booking saved successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// index.js

require('dotenv').config();
const express = require('express');
const cors = require('cors'); // <-- ১. cors নিয়ে আসা হলো
const mongoose = require('mongoose');

const app = express();
const port = 5000;

// Middleware
app.use(cors()); // <-- ২. cors middleware হিসেবে ব্যবহার করা হলো
app.use(express.json()); // Body থেকে JSON ডেটা পার্স করার জন্য

// ডেটাবেসের সাথে সংযোগ স্থাপন
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB-এর সাথে সফলভাবে সংযোগ স্থাপিত হয়েছে"))
  .catch((err) => console.error("ডেটাবেস সংযোগে সমস্যা:", err));

// Projects API Route
const projectsRouter = require('./routes/projects');
app.use('/api/projects', projectsRouter);

app.get('/', (req, res) => {
  res.send('আমার সার্ভার ও ডেটাবেস দুটোই চলছে!');
});

app.listen(port, () => {
  console.log(`সার্ভারটি সফলভাবে http://localhost:${port} -এ চালু হয়েছে`);
});
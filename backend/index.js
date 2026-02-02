const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const productRoutes = require('./routes/product');
app.use('/api/products', productRoutes);


app.use(cors());
app.use(express.json());

// 👇 THIS LINE IS CRITICAL
app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
  res.send('GreenBazaar backend running 🌱');
});

const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected 🟢'))
  .catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/services/db');

dotenv.config();

connectDB();

const app = express();

app.use(express.json({ extended: false }));

const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Bulo Driver API');
});

app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/profile', require('./src/routes/profile'));

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

require('dotenv').config();
const connectDB = require('./config/db');
const app = require('./app.jsx');
const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, () => console.log(`API listening on ${port}`))).catch(err => { console.error('Database connection failed:', err.message); process.exit(1); });

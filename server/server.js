require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');
const contactsRouter = require('./routes/contacts');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/contacts', contactsRouter);

const PORT = process.env.PORT || 5000;

initDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

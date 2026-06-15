require('dotenv').config();
const nameRoutes = require('./routes/nameRoutes');

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/names', nameRoutes);

mongoose.connect(process.env.MONGO_URI).then(
    ()=>{
        console.log('Connected to MongoDB');
    }
).catch(err=>{
    console.log(err);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
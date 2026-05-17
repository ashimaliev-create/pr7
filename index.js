const express = require('express');
const mongoose = require('mongoose');
const authRouter = require('./authRouter');

const PORT = 5000;
const app = express();

app.use(express.json());
app.use('/auth', authRouter);

const start = async () => {
    try {
        await mongoose.connect('mongodb+srv://ilgizo:ilgiz12345@cluster0.5qfkhvq.mongodb.net/?appName=Cluster0');
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    } catch (e) {
        console.log(e);
    }
};

start();
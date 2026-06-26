import express from 'express';
import cors from 'cors';
import config from './config.js';

import ConnectMongoose from './database/mongo/Mongo.js';

import AuthRouter from './routes/Auth.js';
import ContactRoute from './routes/Contact.js';

const PORT = process.env.EXPRESS_PORT;

ConnectMongoose(config.MONGO_URL);

const server = express();

server.use(cors());
server.use(express.json());

server.get('/', (req, res) => {
    res.status(200).send({ message: "Hello from express backend." });
});

server.use('/auth', AuthRouter);

server.use('/contact', ContactRoute);

server.listen(PORT, () => {
    console.log(`[Express]: Server listening on port ${PORT}`);
});
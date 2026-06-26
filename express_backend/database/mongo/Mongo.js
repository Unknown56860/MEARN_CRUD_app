import mongoose from "mongoose";

const ConnectMongoose = async (DB_URL) => {
    mongoose.connect(DB_URL)
    .then(() => {
        console.log(`[Mongo]: Connection successful.`);
    })
    .catch(() => {
        console.log(`[Mongo]: Connection failed.`);
    });
}

export default ConnectMongoose;

import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: Number,
    region: String,
    message: String
});

export default mongoose.model('Contact', ContactSchema);

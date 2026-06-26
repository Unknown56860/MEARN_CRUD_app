import mongoose from "mongoose"

import Auth from "../database/mongo/models/Auth.js";

export const create = async (data) => {
    const newAuth = new Auth(data);
    return await newAuth.save();
}

export const findByEmail = async (email) => {
    return await Auth.findOne({email: email});
}

export const updateByEmail = async (email, data) => {
    return await Auth.findOneAndUpdate(
        {email: email}, data, {returnDocument: 'after', runValidators: true}
    );
}

export const deleteByEmail = async (email) => {
    return await Auth.findOneAndDelete({email: email});
}

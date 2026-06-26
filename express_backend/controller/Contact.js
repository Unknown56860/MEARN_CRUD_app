import mongoose from "mongoose";

import Contact from '../database/mongo/models/Contact.js';

export const getAllContact = async () => {
    return await Contact.find();
};

export const getContactById = async (id) => {
    return await Contact.findById(id);
};

export const createContact = async (data) => {
    const newContact = new Contact(data);
    return await newContact.save();
};

export const updateContactById = async (id, data) => {
    return await Contact.findByIdAndUpdate(
        id, data, { returnDocument: 'after', runValidators: true }
    );
};

export const deleteContactById = async (id) => {
    return await Contact.findByIdAndDelete(id);
};

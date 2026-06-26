import express from 'express';

import * as Contact from '../controller/Contact.js';

import AuthMiddleware from '../middleware/Auth.js';

const ContactRoute = express.Router();

ContactRoute.get('/', async (req, res) => {
    try {
        const contacts = await Contact.getAllContact();
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

ContactRoute.get('/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const contact = await Contact.getContactById(id);
        res.status(200).json(contact);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

ContactRoute.post('/', async (req, res) => {
    const data = req.body;
    try {
        const savedContact = await Contact.createContact(data);
        res.status(201).json(savedContact);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

ContactRoute.put('/:id', AuthMiddleware, async (req, res) => {
    const id = req.params.id;
    const data = req.body;
    try {
        const updatedContact = await Contact.updateContactById(id, data);
        res.status(200).json(updatedContact);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

ContactRoute.delete('/:id', AuthMiddleware, async (req, res) => {
    const id = req.params.id;
    try {
        const deletedContact = await Contact.deleteContactById(id);
        res.status(200).json(deletedContact);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default ContactRoute;

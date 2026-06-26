import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./contact.css";

import * as ContactApi from "../../api/Contact.js";

const ContactList = () => {
    const [contacts, setcontact] = useState([]);

    const navigator = useNavigate();    

    useEffect(() => {
        ContactApi.getAllContact()
        .then((response) => {
            console.log(response.data);
            setcontact(response.data);
        })
        .catch((error) => {
            console.log("Error:", error);
        }) 
    }, []);

    const updateItem = (id) => {
        navigator(`/contact/${id}`);
    }

    const deleteItem = async (id) => {
        const isConfirm = window.confirm("Are you sure want to delete this.");
        try {
            if(isConfirm) {
                const response = await ContactApi.deleteContact(id);
                console.log(response);
                if(response.data) {
                    setcontact(contacts.filter(contact => contact._id !== id));
                } else {
                    alert("There was an error trying to delete.");
                }
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    }

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                    <h1 className="h3 fw-semibold mb-1">Contacts</h1>
                    <p className="text-muted mb-0">
                        You are viewing all the messages we received from our visitors.
                    </p>
                </div>

                <Link to="/contact" className="btn btn-primary">
                    Add Contact
                </Link>
            </div>

            <div className="card border-0 shadow-sm">

                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="w-20">Name</th>
                                <th className="w-20">Region</th>
                                <th className="w-50">Message</th>
                                <th className="w-25 text-end">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {contacts.map((contact) => (
                                <tr key={contact._id}>
                                    <td>{contact.name}</td>
                                    <td>{contact.region}</td>
                                    <td className="message-clamp">{contact.message}</td>
                                    <td className="text-end text-nowrap">
                                        <button
                                            className="btn btn-sm btn-outline-primary me-2"
                                            onClick={() => updateItem(contact._id)}
                                        >
                                            Update
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-danger"
                                            onClick={() => deleteItem(contact._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ContactList;

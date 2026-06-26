import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import * as ContactApi from "../../api/Contact.js";

const ContactForm = () => {
    const { id } = useParams();

    const navigate = useNavigate();

    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [phone, setphone] = useState("");
    const [region, setregion] = useState("");
    const [message, setmessage] = useState("");

    useEffect(() => {
        console.log(id);
        if(!id) { return; }
        ContactApi.getContact(id)
        .then((response) => {
            const data = response.data;
            setname(data.name || "");
            setemail(data.email || "");
            setphone(data.phone || "");
            setregion(data.region || "");
            setmessage(data.message || "");
        })
        .catch((error) => {
            console.log("Error:", error);
        })
    }, [id]);
    
    const submitForm = async (e) => {
        e.preventDefault();
        const contactData = {
            name: name,
            email: email,
            phone: phone,
            region: region,
            message: message,
        };
        try {
            console.log("Sending data...");
            let savedData;
            if(id) {
                savedData = await ContactApi.updateContact(id, contactData); 
            } else {
                savedData = await ContactApi.saveContact(contactData);
            }
            console.log(savedData);
            alert("Contact saved successfully.");
            navigate('/contact/all');

        } catch (error) {
            console.log(error);
            alert("Something went wrong.");
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="row justify-content-center">
                <div className="col-lg-7 col-xl-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h2 className="h3 fw-semibold mb-4">Contact Us</h2>

                            <form onSubmit={submitForm}>
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="form-control"
                                        placeholder="John Doe"
                                        required
                                        value={name}
                                        onChange={(e) => setname(e.target.value)}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="johndoe@hotmail.com"
                                        required
                                        value={email}
                                        onChange={(e) => setemail(e.target.value)}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="phone" className="form-label">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="form-control"
                                        placeholder="9876543210"
                                        pattern="[0-9]{10}"
                                        required
                                        value={phone}
                                        onChange={(e) => setphone(e.target.value)}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="region" className="form-label">
                                        Region
                                    </label>
                                    <select
                                        id="region"
                                        name="region"
                                        className="form-select"
                                        required
                                        value={region}
                                        onChange={(e) => setregion(e.target.value)}
                                    >
                                        <option value="" disabled>
                                            Choose a region...
                                        </option>
                                        <option value="africa">Africa</option>
                                        <option value="europe">Europe</option>
                                        <option value="east asia">East Asia</option>
                                        <option value="south asia">South Asia</option>
                                        <option value="middle east">Middle East</option>
                                        <option value="north america">North America</option>
                                        <option value="latin and caribbean">Latin and Caribbean</option>
                                        <option value="oceania">Oceania</option>
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="message" className="form-label">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        className="form-control"
                                        rows="5"
                                        placeholder="(Optional) Type your message here..."
                                        value={message}
                                        onChange={(e) => setmessage(e.target.value)}
                                    />
                                </div>

                                <div className="d-flex justify-content-end gap-2">
                                    <button type="reset" className="btn btn-outline-secondary">
                                        Clear
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        Save
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <p className="text-muted mt-3 mb-0">
                        See what our other visitors <Link to="/contact/all">shared</Link> with us.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default ContactForm;

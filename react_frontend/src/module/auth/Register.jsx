import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import * as AuthApi from "../../api/Auth.js"

const Register = () => {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [message, setmessage] = useState("");

    const navigate = useNavigate();

    const handleRegister = async(e) => {
        e.preventDefault();

        const info = { name: name, email: email, password: password };

        let response;
        try {
            response = await AuthApi.register(info);
            if(response.data.error) {
                alert(response.data.error);
                return;
            }
    
            if(response.data.message) {
                if(response.data.message === "success") {
                    setmessage("Registration successful");
                    alert("Registration Successful");
                    navigate("/login");
                } else {
                    setmessage(response.data.message);
                }
            }
        }
        catch {
            setmessage("Request failed.");
        }
    }

    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="card shadow-sm border-0" style={{ maxWidth: "420px", width: "100%" }}>
                <div className="card-body p-4">
                    <h2 className="h3 fw-semibold mb-4 text-center">Register</h2>

                    <form onSubmit={handleRegister}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                className="form-control"
                                placeholder="John Doe"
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
                                className="form-control"
                                placeholder="johndoe@hotmail.com"
                                value={email}
                                onChange={(e) => setemail(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                className="form-control"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setpassword(e.target.value)}
                            />
                        </div>

                        {message && (
                            <div className="alert alert-danger py-2 mb-3" role="alert">
                                {message}
                            </div>
                        )}

                        <div className="d-grid">
                            <button type="submit" className="btn btn-primary">
                                Register
                            </button>
                        </div>
                    </form>

                    <p className="text-center text-muted mt-4 mb-0">
                        Already registered? <Link to="/login">Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register;

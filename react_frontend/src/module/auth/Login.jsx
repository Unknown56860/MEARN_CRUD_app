import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import * as AuthApi from '../../api/Auth.js';

const Login = () => {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [message, setmessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async(e) => {
        e.preventDefault();

        const credential = { email: email, password: password };

        let response;
        try {
            response = await AuthApi.login(credential);
            if(response.data.error) {
                alert(response.data.error);
                return;
            }
    
            if(response.data.message) {
                if(response.data.message === "success") {
                    localStorage.setItem("token", response.data.token);
                    setmessage("Login successful");
                    alert("Login Success");
                    navigate("/");
                    window.location.reload();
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
            <div className="card border-0 shadow-sm" style={{ maxWidth: "420px", width: "100%" }}>
                <div className="card-body p-4">
                    <h2 className="h3 fw-semibold mb-4 text-center">Login</h2>

                    <form onSubmit={handleLogin}>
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
                                Log In
                            </button>
                        </div>
                    </form>

                    <p className="text-center text-muted mt-4 mb-0">
                        New user? <Link to="/register">Sign up</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login;

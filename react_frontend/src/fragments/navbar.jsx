import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
        window.location.reload();
    }

    const isLoggedIn = !!localStorage.getItem("token");

    return (
        <nav className="navbar navbar-expand-lg bg-white border-bottom px-4 py-3">
            <div className="container-fluid">
                <Link className="navbar-brand fw-semibold text-dark" to="/">HIVE</Link>
                <div className="collapse navbar-collapse show">
                    <ul className="navbar-nav align-items-lg-center gap-lg-2 mb-0">
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/services">Services</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-dark" to="/contact">Contact Us</Link>
                        </li>
                        <li className="nav-item ms-lg-auto">
                            {isLoggedIn ? 
                                <button onClick={handleLogout} className="btn btn-outline-dark btn-sm ms-lg-3">Logout</button>
                            :
                                <Link className="btn btn-dark btn-sm ms-lg-3" to="/login">Login</Link>
                            }   
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default NavBar;

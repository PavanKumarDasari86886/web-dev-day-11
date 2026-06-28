import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">

            <h2 className="logo">🎓 Student Dashboard</h2>

            <div className="nav-right">

                <input
                    type="text"
                    placeholder="Search..."
                    className="search-box"
                />

                <ul className="nav-links">

                    <li><Link to="/">Home</Link></li>

                    <li><Link to="/profile">Profile</Link></li>

                    <li><Link to="/courses">Courses</Link></li>

                    <li><Link to="/skills">Skills</Link></li>

                    <li>
                        <button className="theme-btn">
                            🌙
                        </button>
                    </li>

                </ul>

            </div>
        </nav>
    );
}

export default Navbar;
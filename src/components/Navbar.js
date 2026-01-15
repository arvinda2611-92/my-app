import React from 'react';
import PropTypes from 'prop-types';
// const myname = "Text_Navbar";


import { Link } from "react-router-dom";

function Navbar(props) {
    const {
        title = "DefaultTitle"
    } = props;

    // const getNavLinkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <Link className="navbar-brand" to="/"> {title} </Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item dropdown">
                        <Link className="nav-link dropdown-toggle" to="/" role="button" data-toggle="dropdown" aria-expanded="false">
                            Analytics
                        </Link>
                        <div className="dropdown-menu">
                            <Link className="dropdown-item" to="/">Action</Link>
                            <div className="dropdown-divider"></div>
                            <Link className="dropdown-item" to="/">Something else here</Link>
                        </div>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link disabled" to="/" >About</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/profile" >Profile</Link>
                    </li>
                </ul>
                <form className="form-inline my-2 my-lg-0">
                    <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search" />
                    <button className="btn btn-outline-success my-2 my-sm-0" type="submit">Search</button>
                </form>
            </div>
        </nav>
    )
}
export default Navbar;
// export { myname };

Navbar.propTypes = {
    title: PropTypes.string,
    dashboard: PropTypes.string.isRequired
};
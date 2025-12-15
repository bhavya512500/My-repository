import React from "react";
import { Button } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { handleCheckForm, handleClearForm, handleShow } from "../Utility/UserSlice";
import { useDispatch } from "react-redux";

const NavBar = () => {
  const dispatch = useDispatch()
  const handleAdd = ()=>{
    dispatch(handleShow())
    dispatch(handleCheckForm("Add"))
    dispatch(handleClearForm())
  }
  return (
    <nav className="navbar navbar-expand-lg bg-success ">
      <div className="container-fluid ">
        <Link className="navbar-brand" to="#">
          Navbar
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse  " id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-auto ">
            <li className="nav-item">
              <Link
                className="nav-link active text-light"
                aria-current="page"
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-light" to="/admin">
                Admin Panel
              </Link>
            </li>
          </ul>
          {/* <form className="d-flex me-5" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button
              className="btn btn-outline-success bg-primary text-light me-5"
              type="submit"
            >
              Search
            </button>
          </form> */}
          <Button variant="primary" className="me-4" onClick={handleAdd}>
            Sign Up
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

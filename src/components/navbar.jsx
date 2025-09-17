import { useState } from 'react';
import { Button, Form, FormControl } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { NavLink, useNavigate } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSelector } from 'react-redux';


function NavbarComponent() {

    // const Selector=useSelector();

    const createItem = useSelector((state) => state.CartSlice.cartitems);

    console.log("createItem=>", createItem)

    const Navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        toast.success("Logged out successfully!");
        Navigate('/login');
    };


    return (
        <>
            <Navbar expand="lg" className="bg-dark sticky-top" variant="dark">
                <Container>
                    <Navbar.Brand href="#home">Gaba Beauty Palace</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <NavLink to={"/login"} className="nav-link">Login</NavLink>
                            <NavLink to={"/home"} className="nav-link">Home</NavLink>
                            <NavLink to={"/products"} className="nav-link">Products</NavLink>
                            <NavLink to={"/about"} className="nav-link">About Us</NavLink>
                            <NavLink to={"/contact"} className="nav-link">Contact Us</NavLink>
                        </Nav>


                        <Nav className="ms-auto">
                            <NavLink to={"/cart"} className="nav-link">
                                🛒 Cart {createItem?.length ? createItem?.length : ""}</NavLink>
                            <span onClick={handleLogout} className="nav-link" style={{ cursor: 'pointer' }}>
                                Logout
                            </span>
                        </Nav>

                    </Navbar.Collapse>
                </Container>
            </Navbar>
            <ToastContainer
                position="top-left"
                autoClose={2000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
        </>
    );
}

export default NavbarComponent;
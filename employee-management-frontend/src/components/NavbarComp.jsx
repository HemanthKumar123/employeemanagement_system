import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useAuth } from '../AuthContext';
import { useNavigate, NavLink } from 'react-router-dom';
import { Button } from 'react-bootstrap';

const NavbarComp = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const logoutUser = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="glass-nav" variant="light">
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="d-flex align-items-center">
          <span className="gradient-text" style={{ fontSize: '1.45rem', letterSpacing: '0.5px' }}>
            Employee CRUD
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {isAuthenticated ? (
              <>
                <Nav.Link as={NavLink} to="/" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                  Dashboard
                </Nav.Link>
                <Nav.Link as={NavLink} to="/addEmp" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                  Add Employee
                </Nav.Link>
                <Button onClick={logoutUser} className="logout-btn ms-2">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                  Login
                </Nav.Link>
                <Nav.Link as={NavLink} to="/register" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                  Register
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarComp;
import React, { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosInstance';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setformData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstname || !formData.lastname || !formData.username || !formData.password || !formData.confirmPassword) {
      toast.warning("Please fill in all fields");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    
    setLoading(true);
    try {
      const response = await axiosInstance.post(
        "http://localhost:8083/register",
        formData,
      );

      if (response.status === 201) {
        toast.success("Registration successful! Please login.");
        navigate("/login");
      } else {
        toast.error("Registration Failed");
      }
    } catch (err) {
      console.log("Error during register " + err);
      const errMsg = err.response?.data || err.message || "An error occurred";
      toast.error(typeof errMsg === 'string' ? errMsg : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handlechange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "85vh", padding: "20px 0" }}>
      <Row className="w-100 justify-content-center">
        <Col md={10} lg={7}>
          <div className="glass-card">
            <h2 className="text-center mb-4 font-weight-bold">
              Create an <span className="gradient-text">Account</span>
            </h2>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem' }}>
              Register below to get started with the system
            </p>

            <Form onSubmit={handleSubmit}>
              <Row>
                <Col sm={6}>
                  <Form.Group className="mb-3" controlId="formFirstname">
                    <Form.Label className="custom-label">First Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="First name" 
                      name="firstname"
                      className="custom-input"
                      value={formData.firstname}
                      onChange={handlechange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group className="mb-3" controlId="formLastname">
                    <Form.Label className="custom-label">Last Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Last name" 
                      name="lastname"
                      className="custom-input"
                      value={formData.lastname}
                      onChange={handlechange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3" controlId="formUsername">
                <Form.Label className="custom-label">Username</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter username" 
                  name="username"
                  className="custom-input"
                  value={formData.username}
                  onChange={handlechange}
                  disabled={loading}
                />
              </Form.Group>

              <Row>
                <Col sm={6}>
                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label className="custom-label">Password</Form.Label>
                    <Form.Control 
                      type="password" 
                      placeholder="Password" 
                      name="password"
                      className="custom-input"
                      value={formData.password}
                      onChange={handlechange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group className="mb-4" controlId="formConfirmPassword">
                    <Form.Label className="custom-label">Confirm Password</Form.Label>
                    <Form.Control 
                      type="password" 
                      placeholder="Confirm password" 
                      name="confirmPassword"
                      className="custom-input"
                      value={formData.confirmPassword}
                      onChange={handlechange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <button type="submit" className="gradient-btn mb-3" disabled={loading}>
                {loading ? "Registering..." : "Register"}
              </button>
            </Form>

            <div className="text-center mt-3">
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Already have an account? </span>
              <Link to="/login" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
                Login
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Register;
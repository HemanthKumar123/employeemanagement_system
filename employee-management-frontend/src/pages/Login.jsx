import React, { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import axiosInstance from '../axiosInstance';
import { toast } from 'react-toastify';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async e => {
    e.preventDefault();
    if (!username || !password) {
      toast.warning("Please fill in all fields");
      return;
    }

    setLoading(true);
    const loginData = { username, password };

    try {
      const response = await axiosInstance.post('http://localhost:8083/login', loginData);
      if (response.status === 200) {
        login();
        toast.success("Welcome back!");
        navigate('/');
      } else {
        toast.error("Login failed for user. Please retry!");
      }
    } catch (error) {
      const errMsg = error.response?.data || error.message || "An error occurred";
      toast.error(typeof errMsg === 'string' ? errMsg : "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "85vh" }}>
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={5}>
          <div className="glass-card">
            <h2 className="text-center mb-4 font-weight-bold">
              Welcome to <span className="gradient-text">Employee CRUD</span>
            </h2>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem' }}>
              Sign in to manage your employee workforce
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formUsername">
                <Form.Label className="custom-label">Username</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter username" 
                  name="username"
                  className="custom-input"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  disabled={loading}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formPassword">
                <Form.Label className="custom-label">Password</Form.Label>
                <Form.Control 
                  type="password" 
                  placeholder="Enter password" 
                  name="password"
                  className="custom-input"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  disabled={loading}
                />
              </Form.Group>

              <button type="submit" className="gradient-btn mb-3" disabled={loading}>
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </Form>

            <div className="text-center mt-3">
              <span className="text-muted" style={{ fontSize: '0.9rem' }}>Don't have an account? </span>
              <Link to="/register" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: '500', fontSize: '0.9rem' }}>
                Register
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
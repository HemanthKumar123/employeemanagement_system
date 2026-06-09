import React, { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../axiosInstance';

const AddEmployee = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    dept: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.dept) {
      toast.warning("Please fill in all fields");
      return;
    }
    if (isNaN(formData.age) || parseInt(formData.age) <= 0) {
      toast.warning("Please enter a valid age");
      return;
    }

    setLoading(true);
    try {
      await axiosInstance.post("http://localhost:8083/addEmployee", formData);
      toast.success("Employee added successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      const errMsg = err.response?.data || err.message || "An error occurred";
      toast.error(typeof errMsg === 'string' ? errMsg : "Failed to add employee");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "85vh", padding: "20px 0" }}>
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={6}>
          <div className="glass-card">
            <h2 className="text-center mb-4 font-weight-bold">
              Add New <span className="gradient-text">Employee</span>
            </h2>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem' }}>
              Fill in the details below to add a new member to the directory
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label className="custom-label">Full Name</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter employee name" 
                  name="name"
                  className="custom-input"
                  value={formData.name}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </Form.Group>

              <Row>
                <Col sm={6}>
                  <Form.Group className="mb-3" controlId="formAge">
                    <Form.Label className="custom-label">Age</Form.Label>
                    <Form.Control 
                      type="number" 
                      placeholder="Enter age" 
                      name="age"
                      className="custom-input"
                      value={formData.age}
                      onChange={handleInputChange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
                <Col sm={6}>
                  <Form.Group className="mb-3" controlId="formDept">
                    <Form.Label className="custom-label">Department</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter department" 
                      name="dept"
                      className="custom-input"
                      value={formData.dept}
                      onChange={handleInputChange}
                      disabled={loading}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <button type="submit" className="gradient-btn mt-3 mb-3" disabled={loading}>
                {loading ? "Adding..." : "Add Employee"}
              </button>
            </Form>

            <div className="text-center mt-2">
              <Link to="/" className="secondary-btn w-100">
                Cancel and Go Back
              </Link>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default AddEmployee;
import React, { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstance from '../axiosInstance';

const UpdateEmployee = () => {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [dept, setDept] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const navigate = useNavigate();
  const { empid } = useParams();

  useEffect(() => {
    axiosInstance.get(`http://localhost:8083/emp/${empid}`)
      .then(res => {
        const data = res.data;
        if (data) {
          setId(data.id || "");
          setName(data.name || "");
          setAge(data.age || "");
          setDept(data.dept || "");
        } else {
          toast.error("Employee not found");
          navigate("/");
        }
      })
      .catch(err => {
        console.log(err);
        toast.error("Failed to load employee details");
        navigate("/");
      })
      .finally(() => {
        setFetching(false);
      });
  }, [empid, navigate]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!name || !age || !dept) {
      toast.warning("Please fill in all fields");
      return;
    }
    if (isNaN(age) || parseInt(age) <= 0) {
      toast.warning("Please enter a valid age");
      return;
    }

    const formData = { id, name, age, dept };
    setLoading(true);
    try {
      await axiosInstance.put(`http://localhost:8083/updateEmp`, formData);
      toast.success("Employee updated successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      const errMsg = err.response?.data || err.message || "An error occurred";
      toast.error(typeof errMsg === 'string' ? errMsg : "Failed to update employee");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "85vh", padding: "20px 0" }}>
      <Row className="w-100 justify-content-center">
        <Col md={8} lg={6}>
          <div className="glass-card">
            <h2 className="text-center mb-4 font-weight-bold">
              Update <span className="gradient-text">Employee</span>
            </h2>
            <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem' }}>
              Modify the fields below to update the employee's details
            </p>

            {fetching ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted mt-3">Fetching record details...</p>
              </div>
            ) : (
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formId">
                  <Form.Label className="custom-label">Employee ID</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="id"
                    className="custom-input"
                    value={id}
                    readOnly
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label className="custom-label">Full Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    placeholder="Enter name" 
                    name="name"
                    className="custom-input"
                    value={name}
                    onChange={e => setName(e.target.value)}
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
                        value={age}
                        onChange={e => setAge(e.target.value)}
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
                        value={dept}
                        onChange={e => setDept(e.target.value)}
                        disabled={loading}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <button type="submit" className="gradient-btn mt-3 mb-3" disabled={loading}>
                  {loading ? "Updating..." : "Update Details"}
                </button>
              </Form>
            )}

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

export default UpdateEmployee;
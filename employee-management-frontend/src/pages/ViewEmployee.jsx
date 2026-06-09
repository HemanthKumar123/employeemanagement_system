import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Table } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosInstance';
import { toast } from 'react-toastify';

const ViewEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchEmployee = async () => {
    try {
      const res = await axiosInstance.get("http://localhost:8083/getEmployees");
      setEmployees(res.data || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  const deleteEmp = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }
    try {
      await axiosInstance.delete(`http://localhost:8083/deleteEmp/${id}`);
      toast.success("Employee deleted successfully");
      fetchEmployee();
    } catch (err) {
      console.log(err);
      toast.error("Failed to delete employee");
    }
  };

  const handleUpdate = id => {
    navigate(`/updateEmp/${id}`)
  }

  return (
    <Container className="py-5">
      <Row className="mb-5 align-items-center">
        <Col>
          <h1 className="m-0 font-weight-bold" style={{ fontSize: '2.2rem' }}>
            Employee <span className="gradient-text">Directory</span>
          </h1>
          <p className="text-muted m-0 mt-2">Manage and view all registered workforce details</p>
        </Col>
        <Col xs="auto">
          <Link to="/addEmp" className="secondary-btn" style={{ background: 'var(--accent-gradient) !important', border: 'none', color: '#fff !important', padding: '12px 24px' }}>
            <span style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>+</span> Add Employee
            </span>
          </Link>
        </Col>
      </Row>

      <Row>
        <Col>
          <div className="glass-card" style={{ padding: '24px', overflowX: 'auto' }}>
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-muted mt-3">Fetching records...</p>
              </div>
            ) : employees && employees.length > 0 ? (
              <Table responsive className="custom-table text-start m-0">
                <thead>
                  <tr>
                    <th style={{ width: '10%' }}>ID</th>
                    <th style={{ width: '35%' }}>Full Name</th>
                    <th style={{ width: '15%' }}>Age</th>
                    <th style={{ width: '20%' }}>Department</th>
                    <th style={{ width: '20%', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp, i) => (
                    <tr key={emp.id || i}>
                      <td style={{ fontWeight: '600', color: 'var(--text-accent)' }}>#{emp.id}</td>
                      <td style={{ fontWeight: '500' }}>{emp.name}</td>
                      <td>{emp.age} years</td>
                      <td>
                        <span className="badge bg-secondary" style={{ background: 'rgba(0, 0, 0, 0.04)', border: '1px solid rgba(0, 0, 0, 0.08)', color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', fontWeight: '500' }}>
                          {emp.dept}
                        </span>
                      </td>
                      <td className="text-end">
                        <button onClick={() => handleUpdate(emp.id)} className="action-btn-edit me-2">
                          Edit
                        </button>
                        <button onClick={() => deleteEmp(emp.id)} className="action-btn-delete">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            ) : (
              <div className="text-center py-5">
                <div style={{ fontSize: '3rem', color: 'var(--text-muted)', marginBottom: '16px' }}>👥</div>
                <h4 className="mb-2">No Employee Records Found</h4>
                <p className="text-muted mb-4" style={{ maxWidth: '400px', margin: '0 auto' }}>
                  There are no employees registered in the system yet. Click below to add one.
                </p>
                <Link to="/addEmp" className="secondary-btn">
                  Add First Employee
                </Link>
              </div>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ViewEmployee;
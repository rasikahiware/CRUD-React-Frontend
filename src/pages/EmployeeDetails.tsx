import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Employee } from '../types/employee';
import { getEmployeeById, deleteEmployee } from '../api/employeeApi';
import { Toast } from '../components/Toast';


const EmployeeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const navigate = useNavigate();
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    if (id) {
      getEmployeeById(Number(id))
        .then(res => setEmployee(res))
        .catch(err => console.error(err));
    }
  }, [id]);

  const handleDelete = async () => {
    if (!id) return;
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(Number(id));
        // alert('Employee deleted successfully');
        // navigate('/');
        setToast({ message: 'Employee deleted successfully', type: 'success' });
        setTimeout(() => navigate('/'), 1000);
      } catch (err) {
        console.error(err);
        // alert('Failed to delete employee');
        setToast({ message: 'Failed to delete employee', type: 'error' });
      }
    }
  };

  if (!employee) return <p style={{ padding: 20 }}>Loading employee details...</p>;

  return (
    <div style={styles.container}>
      
      <h2 style={styles.name}>{employee.name}</h2>

      <div style={styles.divider}></div>

      <div style={styles.headerRow}>
        <h3 style={{ margin: 0, color: '#3dcd58' }}>Details</h3>

        <Link
          to={`/employees/edit/${employee.id}`}
          style={{
            textDecoration: 'none',
            cursor: 'pointer',
            fontSize: '16px',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          ✏️
        </Link>
      </div>

      <div style={styles.detailsBox}>
        <div style={styles.detailRow}>
          <span style={styles.label}>Age:</span>
          <span>{employee.age}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>Gender:</span>
          <span>{employee.gender}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>Address:</span>
          <span>{employee.address}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>Mobile:</span>
          <span>{employee.mobileNumber}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>UAN:</span>
          <span>{employee.uanNumber || 'N/A'}</span>
        </div>

        <div style={styles.detailRow}>
          <span style={styles.label}>Bank:</span>
          <span>{employee.bankDetails}</span>
        </div>
      </div>

      <div style={styles.bottomActions}>
        {/* <button onClick={handleDelete} style={styles.deleteBtn}>
          Delete
        </button> */}

        <Link to="/" style={styles.backLink}>
          ← Back
        </Link>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}      
    </div>
  );
};

export default EmployeeDetails;

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f5f7fa',
    height: '100vh',
    boxSizing: 'border-box' as const,
  },

  name: {
    marginBottom: '8px',
  },

  divider: {
    borderBottom: '1px solid #ccc',
    marginBottom: '15px',
  },

  headerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px', 
    marginBottom: '10px',
  },

  detailsBox: {
    borderTop: '4px solid #3dcd58',
    borderRadius: '10px 10px 0 0',
    backgroundColor: '#fff',
    padding: '15px 20px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },

  detailRow: {
    display: 'grid',
    gridTemplateColumns: '120px 1fr',
    marginBottom: '12px',
    borderBottom: '1px solid #eee',
    paddingBottom: '6px',
  },

  label: {
    fontWeight: 600,
    color: '#555',
    minWidth: '120px', 
  },

  editBtn: {
    backgroundColor: '#2196F3',
    color: 'white',
    padding: '6px 12px',
    textDecoration: 'none',
    borderRadius: '4px',
  },

  deleteBtn: {
    backgroundColor: '#f44336',
    color: 'white',
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },

  bottomActions: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
  },

  backLink: {
    textDecoration: 'none',
    color: '#555',
    alignSelf: 'center',
  },

  detailsheader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px', 
  },

  editIcon: {
    cursor: 'pointer',
    fontSize: '16px',
  },
};
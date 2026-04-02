import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Employee } from '../types/employee';
import { ConfirmModal } from './ConfirmModal';
import { Toast } from './Toast';


export const EmployeeList: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [deleteMode, setDeleteMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [actionType, setActionType] = useState<'delete' | 'restore' | null>(null);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error';} | null>(null);

  const fetchEmployees = async () => {
    const res = await fetch('http://localhost:3000/employees');
    const data = await res.json();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = (id: number) => {
    setSelectedId(id);
    setActionType('delete');
    setModalOpen(true);
  };

  const handleRestore = (id: number) => {
    setSelectedId(id);
    setActionType('restore');
    setModalOpen(true);
  };

  // const handleConfirm = async () => {
  //   if (!selectedId || !actionType) return;

  //   try {
  //     if (actionType === 'delete') {
  //       await fetch(`http://localhost:3000/employees/${selectedId}`, {
  //         method: 'DELETE',
  //       });
  //       setToast({ show: true, message: 'Employee deleted' });
  //     }

  //     if (actionType === 'restore') {
  //       await fetch(`http://localhost:3000/employees/${selectedId}/restore`, {
  //         method: 'PATCH',
  //       });
  //       setToast({ show: true, message: 'Employee restored' });
  //     }

  //     fetchEmployees();
  //   } catch {
  //     setToast({ show: true, message: 'Action failed' });
  //   }

  //   setModalOpen(false);
  // };
  const handleConfirm = async () => {
    if (!selectedId || !actionType) return;

    try {
      if (actionType === 'delete') {
        await fetch(`http://localhost:3000/employees/${selectedId}`, {
          method: 'DELETE',
        });

        setToast({ message: 'Employee deleted successfully', type: 'success' });
      }

      if (actionType === 'restore') {
        await fetch(`http://localhost:3000/employees/${selectedId}/restore`, {
          method: 'PATCH',
        });

        setToast({ message: 'Employee restored successfully', type: 'success' });
      }

      fetchEmployees();
    } catch (err) {
      setToast({ message: 'Something went wrong', type: 'error' });
    }

    setModalOpen(false);
  };


  return (
    <div style={{ padding: '20px', height: '100vh', boxSizing: 'border-box' }}>

      <div
        style={{
          marginBottom: 12,
          borderBottom: '1px solid #ccc',
          paddingBottom: '6px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <span>Add Employee</span>

        <Link
          to="/create"
          style={{
            width: '24px',
            height: '24px',
            backgroundColor: '#3dcd58',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '50%',
            fontWeight: 'bold',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '14px',
            marginLeft: '8px',
          }}
        >
          +
        </Link>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <h2 style={{ margin: 0, color: '#3dcd58' }}>Employees</h2>

        <button
          onClick={() => setDeleteMode(!deleteMode)}
          style={{
            padding: '5px 10px',
            backgroundColor: deleteMode ? '#777' : '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '13px', 
          }}
        >
          {deleteMode ? 'Cancel' : 'Delete'}
        </button>
      </div>

      <div
        style={{
          borderTop: '4px solid #3dcd58',
          borderRadius: '10px 10px 0 0',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          backgroundColor: '#fff',
          height: 'calc(100vh - 140px)',
          overflowY: 'auto',
          padding: '10px 20px',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ccc', textAlign: 'left' }}>
              <th style={{ paddingBottom: '8px' }}>Name</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(emp => (
              <tr key={emp.id} style={{ borderBottom: '1px solid #eee' }}>
                
                {/* Name */}
                <td style={{ padding: '8px 0' }}>
                  {emp.isActive ? (
                    <Link
                      to={`/employees/${emp.id}`}
                      style={{
                        textDecoration: 'none',
                        color: '#000',
                      }}
                    >
                      {emp.name}
                    </Link>
                  ) : (
                    <span
                      style={{
                        textDecoration: 'line-through',
                        color: '#888',
                        cursor: 'not-allowed',
                      }}
                    >
                      {emp.name}
                    </span>
                  )}
                </td>

                {/* Status */}
                <td>
                  {emp.isActive ? (
                    <span style={{ color: 'green', fontWeight: 'bold' }}>
                      Active
                    </span>
                  ) : (
                    <span style={{ color: 'red', fontWeight: 'bold' }}>
                      Inactive
                    </span>
                  )}
                </td>

                <td style={{ textAlign: 'right' }}>
                  {emp.isActive && deleteMode && (
                    <button
                      onClick={() => handleDelete(emp.id)}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '18px',
                        color: '#f44336',
                      }}
                      title="Delete employee"
                    >
                      🗑️
                    </button>
                  )}

                  {!emp.isActive && (
                    <button
                      onClick={() => handleRestore(emp.id)}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}  
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '18px',
                        color: '#4CAF50',
                      }}
                      title="Restore employee"
                    >
                      ♻️
                    </button>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConfirmModal
        isOpen={modalOpen}
        message={
          actionType === 'delete'
            ? 'Are you sure you want to delete this employee?'
            : 'Are you sure you want to restore this employee?'
        }
        onConfirm={handleConfirm}
        onCancel={() => setModalOpen(false)}
      />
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
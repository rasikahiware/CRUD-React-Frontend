import React, { useEffect, useState } from 'react';
import { Employee } from '../types/employee';
import { Link } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  // useEffect(() => {
  //   const fetchEmployees = async () => {
  //     try {
  //       const res = await fetch('http://localhost:3000/employees');
  //       const data = await res.json();
  //       setEmployees(data);
  //     } catch (err) {
  //       console.error('Error fetching employees:', err);
  //     }
  //   };

  //   fetchEmployees();
  // }, []);
  
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await fetch('http://localhost:3000/employees');
        const data = await res.json();
        setEmployees(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchEmployees(); // initial fetch

    const interval = setInterval(fetchEmployees, 3000); // every 3 seconds
    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div
      style={{
        width: '200px',
        backgroundColor: '#fbf8f8',
        padding: '20px 0 0 0',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: '#3dcd58',
          color: '#fff',
          fontWeight: 'bold',
          fontSize: '16px',
          padding: '12px 20px',
          userSelect: 'none',
          flexShrink: 0,
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: 'none',
            color: '#fff',
          }}
        >
          Employees
        </Link>
      </div>

      {/* Employee list */}
      <ul
        style={{
          margin: 0,
          padding: '10px 20px',
          listStyle: 'none',
          overflowY: 'auto',
          flexGrow: 1,
          fontWeight: 'normal',
          fontSize: '14px',
          boxSizing: 'border-box',
        }}
      >
        {employees.map(emp => (
          <li key={emp.id} style={{ marginBottom: '10px' }}>
            <Link
              to={`/employees/${emp.id}`} // routes to details page
              style={{
                textDecoration: 'none',
                color: '#000',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: 'block',
              }}
              title={emp.name}
            >
              {emp.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
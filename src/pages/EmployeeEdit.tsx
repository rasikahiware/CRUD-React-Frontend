import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Employee } from '../types/employee';
import { getEmployeeById, updateEmployee } from '../api/employeeApi';
import { Toast } from '../components/Toast';

const EmployeeEdit: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState<Employee | null>(null);

  const [errors, setErrors] = useState<Partial<Record<keyof Employee, string>>>({});
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  useEffect(() => {
    if (id) {
      getEmployeeById(Number(id)).then(setForm);
    }
  }, [id]);

  const handleChange = (e: any) => {
    if (!form) return;

    setForm({ ...form, [e.target.name]: e.target.value });

    // clear error while typing
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof Employee, string>> = {};

    if (!form?.name?.trim()) newErrors.name = 'Name is required';

    if (!form?.age) newErrors.age = 'Age is required';
    else if (isNaN(Number(form.age))) newErrors.age = 'Must be a number';

    if (!form?.gender) newErrors.gender = 'Gender required';

    if (!form?.address?.trim()) newErrors.address = 'Address required';
    else if (form.address.length > 150)
      newErrors.address = 'Max 150 chars';

    if (!form?.mobileNumber)
      newErrors.mobileNumber = 'Mobile required';
    else if (!/^\d{10}$/.test(form.mobileNumber))
      newErrors.mobileNumber = 'Must be 10 digits';

    if (!form?.bankDetails?.trim())
      newErrors.bankDetails = 'Bank details required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!form || !id) return;

    if (!validate()) return;

    try {
      const { id: _, ...dataWithoutId } = form;

      await updateEmployee(Number(id), {
        ...dataWithoutId,
        age: Number(form.age),
      });

      // alert('Employee updated successfully!');
      // navigate(`/employees/${id}`);
      setToast({ message: 'Employee updated successfully!', type: 'success' });
      setTimeout(() => navigate(`/employees/${id}`), 1000);

    } catch (err) {
      console.error(err);
      // alert('Update failed');
      setToast({ message: 'Failed to update employee.', type: 'error' });
    }
  };

  if (!form) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={styles.overlay} onClick={() => navigate(-1)}>
      <div style={styles.card} onClick={(e) => e.stopPropagation()}>
        <h2 style={styles.title}>Edit Employee</h2>

        {/* NAME */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Name <span style={styles.asterisk}>*</span>
          </label>
          <input name="name" value={form.name} onChange={handleChange} style={styles.input} />
          {errors.name && <span style={styles.errorBelow}>{errors.name}</span>}
        </div>

        {/* AGE */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Age <span style={styles.asterisk}>*</span>
          </label>
          <input name="age" value={form.age} onChange={handleChange} style={styles.input} />
          {errors.age && <span style={styles.errorBelow}>{errors.age}</span>}
        </div>

        {/* GENDER */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Gender <span style={styles.asterisk}>*</span>
          </label>
          <div style={styles.radioGroup}>
            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === 'Male'}
                onChange={handleChange}
              />
              Male
            </label>

            <label style={styles.radioLabel}>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={form.gender === 'Female'}
                onChange={handleChange}
              />
              Female
            </label>
          </div>
          {errors.gender && <span style={styles.errorBelow}>{errors.gender}</span>}
        </div>

        {/* ADDRESS */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Address <span style={styles.asterisk}>*</span>
          </label>
          <textarea name="address" value={form.address} onChange={handleChange} style={styles.input} />
          {errors.address && <span style={styles.errorBelow}>{errors.address}</span>}
        </div>

        {/* MOBILE */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Mobile Number <span style={styles.asterisk}>*</span>
          </label>
          <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} style={styles.input} />
          {errors.mobileNumber && <span style={styles.errorBelow}>{errors.mobileNumber}</span>}
        </div>

        {/* UAN */}
        <div style={styles.formGroup}>
          <label style={styles.label}>UAN Number</label>
          <input name="uanNumber" value={form.uanNumber || ''} onChange={handleChange} style={styles.input} />
        </div>

        {/* BANK */}
        <div style={styles.formGroup}>
          <label style={styles.labelWithAsterisk}>
            Bank Details <span style={styles.asterisk}>*</span>
          </label>
          <input name="bankDetails" value={form.bankDetails} onChange={handleChange} style={styles.input} />
          {errors.bankDetails && <span style={styles.errorBelow}>{errors.bankDetails}</span>}
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={handleSubmit} style={styles.saveBtn}>Update</button>
          <button onClick={() => navigate(-1)} style={styles.cancelBtn}>Cancel</button>
        </div>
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

export default EmployeeEdit;

const styles = {
  overlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backdropFilter: 'blur(6px)',
    backgroundColor: 'rgba(0,0,0,0.2)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  card: {
    width: '400px',
    padding: '25px',
    borderRadius: '12px',
    backgroundColor: '#fff',
    boxShadow: '0 6px 18px rgba(0,0,0,0.15)',
  },
  title: {
    textAlign: 'center' as const,
    marginBottom: '20px',
  },
  formGroup: {
    marginBottom: '15px',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  labelWithAsterisk: {
    marginBottom: '5px',
    fontWeight: 500,
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    color: '#333',
  },
  label: {
    marginBottom: '5px',
    fontWeight: 500,
    color: '#333',
  },
  asterisk: {
    color: 'red',
    fontWeight: 'bold',
  },
  input: {
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    marginTop: '5px',
    fontSize: '14px',
  },
  radioGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '5px',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer',
  },
  errorBelow: {
    color: 'red',
    fontSize: '12px',
    marginTop: '4px',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '20px',
  },
  saveBtn: {
    backgroundColor: '#3dcd58',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  cancelBtn: {
    backgroundColor: '#888',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
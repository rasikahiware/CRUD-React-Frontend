// frontend/src/components/EmployeeForm.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toast } from '../components/Toast';

interface EmployeeFormState {
  name: string;
  age: string;
  gender: string;
  address: string;
  mobileNumber: string;
  uanNumber: string;
  bankDetails: string;
}

export const EmployeeForm: React.FC = () => {
  const [form, setForm] = useState<EmployeeFormState>({
    name: '',
    age: '',
    gender: '',
    address: '',
    mobileNumber: '',
    uanNumber: '',
    bankDetails: '',
  });

  const [errors, setErrors] = useState<Partial<EmployeeFormState>>({});

  const navigate = useNavigate();
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // remove error as user types
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors: Partial<EmployeeFormState> = {};

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!form.age) {
      newErrors.age = 'Age is required';
    } else if (isNaN(Number(form.age))) {
      newErrors.age = 'Age must be a number';
    }

    if (!form.gender) {
      newErrors.gender = 'Gender is required';
    }

    if (!form.address.trim()) {
      newErrors.address = 'Address is required';
    } else if (form.address.length > 150) {
      newErrors.address = 'Max 150 characters allowed';
    }

    if (!form.mobileNumber) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(form.mobileNumber)) {
      newErrors.mobileNumber = 'Must be 10 digits';
    }

    if (!form.bankDetails.trim()) {
      newErrors.bankDetails = 'Bank details required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await fetch('http://localhost:3000/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: Number(form.age) }),
      });

      if (res.ok) {
        // alert('Employee created successfully!');
        // navigate('/');
        setToast({ message: 'Employee created successfully!', type: 'success'});
        setTimeout(() => navigate('/', { state: { refresh: true } }), 1000);
      } else {
        // alert('Error creating employee');
        setToast({ message: 'Error creating employee', type: 'error' });
      }
    } catch (err) {
      console.error(err);
      alert('Error creating employee');
    }
  };

  return (
    <div style={styles.overlay} onClick={() => navigate(-1)}>
      <div style={styles.card} onClick={(e) => e.stopPropagation()}>
        <h2 style={styles.title}>Create Employee</h2>

        {/* NAME */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Name <span style={styles.asterisk}>*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.name && <span style={styles.error}>{errors.name}</span>}
        </div>

        {/* AGE */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Age <span style={styles.asterisk}>*</span>
          </label>
          <input
            name="age"
            value={form.age}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.age && <span style={styles.error}>{errors.age}</span>}
        </div>

        {/* GENDER */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Gender <span style={styles.asterisk}>*</span>
          </label>
          <div style={styles.radioGroup}>
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={form.gender === 'Male'}
                onChange={handleChange}
              />
              Male
            </label>
            <label>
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
          {errors.gender && <span style={styles.error}>{errors.gender}</span>}
        </div>

        {/* ADDRESS */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Address <span style={styles.asterisk}>*</span>
          </label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.address && <span style={styles.error}>{errors.address}</span>}
        </div>

        {/* MOBILE */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Mobile Number <span style={styles.asterisk}>*</span>
          </label>
          <input
            name="mobileNumber"
            value={form.mobileNumber}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.mobileNumber && (
            <span style={styles.error}>{errors.mobileNumber}</span>
          )}
        </div>

        {/* UAN */}
        <div style={styles.formGroup}>
          <label style={styles.label}>UAN Number</label>
          <input
            name="uanNumber"
            value={form.uanNumber}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* BANK */}
        <div style={styles.formGroup}>
          <label style={styles.label}>
            Bank Details <span style={styles.asterisk}>*</span>
          </label>
          <input
            name="bankDetails"
            value={form.bankDetails}
            onChange={handleChange}
            style={styles.input}
          />
          {errors.bankDetails && (
            <span style={styles.error}>{errors.bankDetails}</span>
          )}
        </div>

        <div style={styles.buttonGroup}>
          <button onClick={handleSubmit} style={styles.saveBtn}>
            Save
          </button>
          <button onClick={() => navigate(-1)} style={styles.cancelBtn}>
            Cancel
          </button>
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
  },
  card: {
    width: '400px',
    padding: '25px',
    borderRadius: '12px',
    backgroundColor: '#fff',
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
  label: {
    fontWeight: 500,
  },
  asterisk: {
    color: 'red',
  },
  input: {
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    marginTop: '5px',
  },
  radioGroup: {
    display: 'flex',
    gap: '20px',
    marginTop: '5px',
  },
  error: {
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
    backgroundColor: '#999',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
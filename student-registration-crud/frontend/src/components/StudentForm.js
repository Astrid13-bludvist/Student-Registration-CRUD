import React, { useState, useEffect } from 'react';

function StudentForm({ student, onSave, onCancel }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    enrollmentNumber: '',
    course: 'Computer Science',
    semester: 1,
    dateOfBirth: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (student) {
      setForm({
        firstName: student.firstName || '',
        lastName: student.lastName || '',
        email: student.email || '',
        phone: student.phone || '',
        enrollmentNumber: student.enrollmentNumber || '',
        course: student.course || 'Computer Science',
        semester: student.semester || 1,
        dateOfBirth: student.dateOfBirth ? new Date(student.dateOfBirth).toISOString().slice(0,10) : '',
        address: student.address || '',
      });
    }
  }, [student]);

  const validate = () => {
    const errs = {};
    if (!form.firstName) errs.firstName = 'First name is required';
    if (!form.lastName) errs.lastName = 'Last name is required';
    if (!form.email) errs.email = 'Email is required';
    if (!form.phone) errs.phone = 'Phone is required';
    if (!form.enrollmentNumber) errs.enrollmentNumber = 'Enrollment number is required';
    if (!form.address) errs.address = 'Address is required';
    if (!form.dateOfBirth) errs.dateOfBirth = 'Date of birth is required';
    if (form.semester < 1 || form.semester > 8) errs.semester = 'Semester must be between 1 and 8';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(form);
  };

  return (
    <div className="student-form-wrapper">
      <form className="student-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input name="firstName" value={form.firstName} onChange={handleChange} />
            {errors.firstName && <small className="error">{errors.firstName}</small>}
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input name="lastName" value={form.lastName} onChange={handleChange} />
            {errors.lastName && <small className="error">{errors.lastName}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input name="email" value={form.email} onChange={handleChange} />
            {errors.email && <small className="error">{errors.email}</small>}
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
            {errors.phone && <small className="error">{errors.phone}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Enrollment Number</label>
            <input name="enrollmentNumber" value={form.enrollmentNumber} onChange={handleChange} />
            {errors.enrollmentNumber && <small className="error">{errors.enrollmentNumber}</small>}
          </div>

          <div className="form-group">
            <label>Course</label>
            <select name="course" value={form.course} onChange={handleChange}>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Electronics</option>
              <option>Mechanical</option>
              <option>Civil</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Semester</label>
            <input type="number" name="semester" value={form.semester} onChange={handleChange} min="1" max="8" />
            {errors.semester && <small className="error">{errors.semester}</small>}
          </div>

          <div className="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} />
            {errors.dateOfBirth && <small className="error">{errors.dateOfBirth}</small>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group full-width">
            <label>Address</label>
            <textarea name="address" value={form.address} onChange={handleChange}></textarea>
            {errors.address && <small className="error">{errors.address}</small>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-success">Save</button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;

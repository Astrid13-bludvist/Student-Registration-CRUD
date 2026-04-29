import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch all students
  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.students);
    } catch (err) {
      setError('Failed to fetch students. Make sure the backend server is running on port 5000.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle Add/Update Student
  const handleSaveStudent = async (studentData) => {
    try {
      if (editingStudent) {
        // Update existing student
        const response = await axios.put(`/api/students/${editingStudent._id}`, studentData);
        setSuccessMessage('Student updated successfully!');
        setStudents(students.map(s => s._id === editingStudent._id ? response.data.student : s));
        setEditingStudent(null);
      } else {
        // Add new student
        const response = await axios.post('/api/students', studentData);
        setSuccessMessage('Student registered successfully!');
        setStudents([response.data.student, ...students]);
      }
      setShowForm(false);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save student');
    }
  };

  // Handle Delete Student
  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`/api/students/${id}`);
        setStudents(students.filter(s => s._id !== id));
        setSuccessMessage('Student deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete student');
      }
    }
  };

  // Handle Edit Student
  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  // Handle Cancel
  const handleCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
    setError('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Student Registration System</h1>
        <p>Manage student registrations efficiently</p>
      </header>

      <div className="app-content">
        {error && <div className="alert alert-error">{error}</div>}
        {successMessage && <div className="alert alert-success">{successMessage}</div>}

        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Add New Student
          </button>
        )}

        {showForm && (
          <StudentForm
            student={editingStudent}
            onSave={handleSaveStudent}
            onCancel={handleCancel}
          />
        )}

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : (
          <StudentList
            students={students}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        )}
      </div>
    </div>
  );
}

export default App;

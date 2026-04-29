import React from 'react';
import './StudentList.css';

function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="student-list">
      {students.length === 0 ? (
        <div className="empty">No students registered yet.</div>
      ) : (
        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Enrollment</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(student => (
              <tr key={student._id}>
                <td>{student.firstName} {student.lastName}</td>
                <td>{student.email}</td>
                <td>{student.enrollmentNumber}</td>
                <td>{student.course}</td>
                <td>{student.semester}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => onEdit(student)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => onDelete(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;

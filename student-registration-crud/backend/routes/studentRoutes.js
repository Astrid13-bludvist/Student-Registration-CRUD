const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// CREATE - Add a new student
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, enrollmentNumber, course, semester, dateOfBirth, address } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !enrollmentNumber || !course || !semester || !dateOfBirth || !address) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if email already exists
    const existingEmail = await Student.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Check if enrollment number already exists
    const existingEnrollment = await Student.findOne({ enrollmentNumber });
    if (existingEnrollment) {
      return res.status(400).json({ error: 'Enrollment number already exists' });
    }

    const student = new Student({
      firstName,
      lastName,
      email,
      phone,
      enrollmentNumber,
      course,
      semester,
      dateOfBirth,
      address,
    });

    const savedStudent = await student.save();
    res.status(201).json({ message: 'Student registered successfully', student: savedStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ - Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ total: students.length, students });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ - Get a single student by ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE - Update a student by ID
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, enrollmentNumber, course, semester, dateOfBirth, address } = req.body;

    // Check if email is being changed and already exists
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    if (email && email !== student.email) {
      const existingEmail = await Student.findOne({ email });
      if (existingEmail) {
        return res.status(400).json({ error: 'Email already registered' });
      }
    }

    // Check if enrollment number is being changed and already exists
    if (enrollmentNumber && enrollmentNumber !== student.enrollmentNumber) {
      const existingEnrollment = await Student.findOne({ enrollmentNumber });
      if (existingEnrollment) {
        return res.status(400).json({ error: 'Enrollment number already exists' });
      }
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { firstName, lastName, email, phone, enrollmentNumber, course, semester, dateOfBirth, address },
      { new: true, runValidators: true }
    );

    res.json({ message: 'Student updated successfully', student: updatedStudent });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Delete a student by ID
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully', student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Student = require('./models/Student');

const users = [
  {
    empid: 'EMP001',
    name: 'Dr. Rajesh Sharma',
    email: 'rajesh.sharma@university.edu',
    password: 'password123',
  },
  {
    empid: 'EMP002',
    name: 'Prof. Anita Desai',
    email: 'anita.desai@university.edu',
    password: 'password123',
  },
  {
    empid: 'EMP003',
    name: 'Mr. Vikram Patel',
    email: 'vikram.patel@university.edu',
    password: 'password123',
  },
];

const students = [
  {
    name: 'Arjun Mehta',
    addr: '12, MG Road, Pune, Maharashtra',
    stream: 'Engineering',
    year: 1,
  },
  {
    name: 'Priya Nair',
    addr: '45, Baner Road, Pune, Maharashtra',
    stream: 'Science',
    year: 2,
  },
  {
    name: 'Rohit Kumar',
    addr: '7, FC Road, Pune, Maharashtra',
    stream: 'Commerce',
    year: 3,
  },
  {
    name: 'Sneha Joshi',
    addr: '23, Kothrud, Pune, Maharashtra',
    stream: 'Management',
    year: 1,
  },
  {
    name: 'Amit Singh',
    addr: '88, Viman Nagar, Pune, Maharashtra',
    stream: 'Medicine',
    year: 4,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Student.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create users
    const createdUsers = await User.create(users);
    console.log(`👥 Created ${createdUsers.length} employees`);

    // Assign students to first employee
    const studentsWithUser = students.map((s) => ({
      ...s,
      addedBy: createdUsers[0]._id,
    }));

    await Student.create(studentsWithUser);
    console.log(`🎓 Created ${students.length} students`);

    console.log('\n📋 Login Credentials:');
    users.forEach((u) => {
      console.log(`  ${u.empid} | ${u.email} | password: ${u.password}`);
    });

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seedDB();

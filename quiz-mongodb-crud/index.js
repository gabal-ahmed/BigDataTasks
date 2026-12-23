// Quiz: MongoDB Connection and CRUD Operations
// Big Data Management | Node.js + MongoDB (Mongoose)

require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_URL; // MongoDB Atlas connection string from .env

// ---------- Schema & Model ----------
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 0 },
  gpa: { type: Number, min: 0, max: 4 }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

// ---------- CREATE ----------
async function createStudents() {
  const one = await Student.create({ name: 'Ahmed Ali', email: 'ahmed@example.com', age: 21, gpa: 3.2 });
  console.log('Created one:', one.name);

  const many = await Student.insertMany([
    { name: 'Sara Mohamed', email: 'sara@example.com', age: 20, gpa: 3.8 },
    { name: 'Omar Hassan', email: 'omar@example.com', age: 22, gpa: 2.9 },
    { name: 'Mona Adel', email: 'mona@example.com', age: 23, gpa: 3.5 }
  ]);
  console.log(`Created many: ${many.length} students`);
}

// ---------- READ ----------
async function readStudents() {
  const all = await Student.find();
  console.log('\nAll students:');
  all.forEach(s => console.log(`  - ${s.name} | ${s.email} | age ${s.age} | gpa ${s.gpa}`));

  const one = await Student.findOne({ email: 'sara@example.com' });
  console.log('\nFind one (sara):', one ? one.name : 'not found');

  const top = await Student.find({ gpa: { $gte: 3.5 } }).sort({ gpa: -1 });
  console.log('Students with gpa >= 3.5:', top.map(s => s.name).join(', '));
}

// ---------- UPDATE ----------
async function updateStudent() {
  const updated = await Student.findOneAndUpdate(
    { email: 'omar@example.com' },
    { $set: { gpa: 3.1, age: 23 } },
    { returnDocument: 'after', runValidators: true }
  );
  console.log('\nUpdated:', updated.name, '-> gpa', updated.gpa, ', age', updated.age);

  const res = await Student.updateMany({}, { $inc: { age: 1 } });
  console.log('updateMany (age + 1) modified:', res.modifiedCount);
}

// ---------- DELETE ----------
async function deleteStudent() {
  const deleted = await Student.findOneAndDelete({ email: 'mona@example.com' });
  console.log('\nDeleted:', deleted ? deleted.name : 'not found');

  const remaining = await Student.countDocuments();
  console.log('Remaining students:', remaining);
}

// ---------- Main ----------
async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log('Connected to MongoDB Atlas, database:', mongoose.connection.name);

    await Student.deleteMany({}); // start clean every run

    await createStudents();
    await readStudents();
    await updateStudent();
    await deleteStudent();
    await readStudents();
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

main();

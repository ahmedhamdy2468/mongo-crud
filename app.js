const mongoose = require('mongoose');

// شكل بيانات الطالب
const Student = mongoose.model('Student', new mongoose.Schema({
  name: String,
  department: String,
  age: Number
}));

async function main() {
  try {
    // الاتصال بقاعدة البيانات
    await mongoose.connect('mongodb://127.0.0.1:27017/university');
    console.log('Connected to MongoDB');

    // Create: إضافة
    const student = await Student.create({ name: 'Ahmed', department: 'CS', age: 20 });
    console.log('Created:', student);

    // Read: قراءة
    console.log('Read:', await Student.find());

    // Update: تعديل
    const updated = await Student.findByIdAndUpdate(student._id, { age: 21 }, { returnDocument: 'after' });
    console.log('Updated:', updated);

    // Delete: مسح
    await Student.findByIdAndDelete(student._id);
    console.log('Deleted. Remaining:', await Student.find());
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

main();

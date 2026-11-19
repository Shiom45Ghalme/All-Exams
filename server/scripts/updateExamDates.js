import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Exam } from '../models/index.js';

dotenv.config();

const updates = [
  {
    oldName: 'UPSC Civil Services Exam 2025',
    newName: 'UPSC Civil Services Exam 2026',
    registrationStartDate: new Date('2026-02-01'),
    registrationEndDate: new Date('2026-03-21'),
    examDate: new Date('2026-06-14'),
    resultDate: new Date('2026-10-10'),
  },
  {
    oldName: 'JEE Main 2025 (Session 1)',
    newName: 'JEE Main 2026 (Session 1)',
    registrationStartDate: new Date('2025-11-01'),
    registrationEndDate: new Date('2026-01-10'),
    examDate: new Date('2026-02-15'),
    resultDate: new Date('2026-03-10'),
  },
  {
    oldName: 'NEET UG 2025',
    newName: 'NEET UG 2026',
    registrationStartDate: new Date('2025-12-01'),
    registrationEndDate: new Date('2026-02-20'),
    examDate: new Date('2026-05-03'),
    resultDate: new Date('2026-06-15'),
  },
  {
    oldName: 'SSC CGL 2025',
    newName: 'SSC CGL 2026',
    registrationStartDate: new Date('2026-01-15'),
    registrationEndDate: new Date('2026-02-28'),
    examDate: new Date('2026-04-20'),
    resultDate: new Date('2026-07-15'),
  },
  {
    oldName: 'IBPS PO 2025',
    newName: 'IBPS PO 2026',
    registrationStartDate: new Date('2026-07-01'),
    registrationEndDate: new Date('2026-08-15'),
    examDate: new Date('2026-10-25'),
    resultDate: new Date('2026-12-20'),
  },
  {
    oldName: 'RRB NTPC 2025',
    newName: 'RRB NTPC 2026',
    registrationStartDate: new Date('2026-01-01'),
    registrationEndDate: new Date('2026-02-15'),
    examDate: new Date('2026-04-10'),
    resultDate: new Date('2026-07-01'),
  },
  {
    oldName: 'GATE 2025',
    newName: 'GATE 2026',
    registrationStartDate: new Date('2025-09-01'),
    registrationEndDate: new Date('2025-10-10'),
    examDate: new Date('2026-02-07'),
    resultDate: new Date('2026-03-20'),
  },
  {
    oldName: 'CAT 2024',
    newName: 'CAT 2026',
    registrationStartDate: new Date('2026-08-01'),
    registrationEndDate: new Date('2026-09-15'),
    examDate: new Date('2026-11-29'),
    resultDate: new Date('2027-01-05'),
  },
  {
    oldName: 'MPSC State Service Exam 2025',
    newName: 'MPSC State Service Exam 2026',
    registrationStartDate: new Date('2026-01-10'),
    registrationEndDate: new Date('2026-02-28'),
    examDate: new Date('2026-05-10'),
    resultDate: new Date('2026-09-15'),
  },
];

const run = async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/docucenter');
  console.log('Connected to MongoDB\n');

  let count = 0;
  for (const u of updates) {
    const { oldName, newName, ...dates } = u;
    const result = await Exam.findOneAndUpdate(
      { name: oldName },
      { $set: { name: newName, ...dates, status: 'active' } },
      { new: true }
    );
    if (result) {
      console.log(`✅ Updated: ${newName}`);
      count++;
    } else {
      console.log(`⚠️  Not found: ${oldName}`);
    }
  }

  console.log(`\n🎉 Done! ${count} exams updated to latest 2026-2027 dates.`);
  process.exit(0);
};

run().catch(e => { console.error(e); process.exit(1); });

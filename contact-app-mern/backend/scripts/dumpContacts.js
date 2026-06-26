import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Contact from '../models/Contact.js';

dotenv.config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/contact-app';

async function run() {
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    const docs = await Contact.find().sort({ createdAt: -1 }).lean();
    console.log(JSON.stringify(docs, null, 2));
  } catch (err) {
    console.error('Error:', err.message || err);
  } finally {
    await mongoose.disconnect();
  }
}

run();

const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  reportType: { type: String, required: true, enum: ['Lost', 'Found'] },
  category: { type: String, required: true, enum: ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'] },
  location: { type: String, required: true, trim: true, maxlength: 160 },
  reportDate: { type: Date, required: true },
  studentName: { type: String, required: true, trim: true, maxlength: 120 },
  rollNumber: { type: String, required: true, trim: true, maxlength: 40 },
  contactEmail: { type: String, required: true, trim: true, lowercase: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  status: { type: String, enum: ['Open', 'Claimed', 'Returned'], default: 'Open' }
}, { timestamps: true, collection: 'items' });

module.exports = mongoose.model('Item', itemSchema);

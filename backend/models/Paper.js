const mongoose = require('mongoose');

const PaperSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  abstract: { type: String },
  link: { type: String }, // optional PDF or URL
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Paper', PaperSchema);

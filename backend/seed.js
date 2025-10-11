const mongoose = require('mongoose');
const Paper = require('./models/Paper');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('MongoDB connected');

    const papers = [
      { title: "AI in Healthcare", author: "Juan Moncy", abstract: "Study of AI applications in healthcare." },
      { title: "Quantum Computing Basics", author: "Alice Johnson", abstract: "Intro to quantum computing." },
      { title: "Data Mining Techniques", author: "Bob Smith", abstract: "Overview of data mining methods." },
      { title: "Machine Learning 101", author: "Catherine Lee", abstract: "Basic ML concepts and algorithms." },
      { title: "Deep Learning Advances", author: "David Kim", abstract: "Recent progress in deep learning." },
      { title: "Blockchain in Finance", author: "Emma Brown", abstract: "Using blockchain in financial systems." },
      { title: "IoT Security Challenges", author: "Frank Wilson", abstract: "Securing Internet of Things devices." },
      { title: "Natural Language Processing", author: "Grace Liu", abstract: "Introduction to NLP techniques." },
      { title: "Big Data Analytics", author: "Henry Adams", abstract: "Analyzing large datasets efficiently." },
      { title: "Cybersecurity Fundamentals", author: "Ivy Martinez", abstract: "Basics of cybersecurity principles." }
    ];

    await Paper.deleteMany(); // optional: clears old data
    await Paper.insertMany(papers);
    console.log('Seed data added');
    process.exit();
  })
  .catch(err => console.log(err));

const express = require('express');
const path = require('path');
const fs = require('fs');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 3000;

const url = process.env.MONGO_URL || 'mongodb://admin:password@mongodb:27017';
const client = new MongoClient(url);
let db;

async function connectDB() {
  await client.connect();
  db = client.db('user-account');
  console.log('Connected to MongoDB');
}
connectDB();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

app.get('/get-profile', async (req, res) => {
  try {
    const result = await db.collection('users').findOne({ userid: 1 });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/update-profile', async (req, res) => {
  try {
    const userObj = req.body;
    const query = { userid: userObj.userid };
    const newValues = { $set: userObj };

    await db.collection('users').updateOne(query, newValues, { upsert: true });
    console.log('successfully updated or inserted');
    res.json(userObj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/profile-picture', (req, res) => {
  const imgPath = path.join(__dirname, 'profile-1.jpg');
  fs.readFile(imgPath, (err, img) => {
    if (err) {
      return res.status(404).json({ error: 'Profile picture not found' });
    }
    res.writeHead(200, { 'Content-Type': 'image/jpeg' });
    res.end(img, 'binary');
  });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

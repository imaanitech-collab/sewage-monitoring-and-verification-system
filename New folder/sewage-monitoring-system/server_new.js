const express = require('express');
const twilio = require('twilio');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve uploaded images
app.use('/uploads', express.static('uploads'));

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// Twilio credentials (replace with your own)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const recipientPhoneNumber = '+256752802167';

const client = new twilio(accountSid, authToken);

// Endpoint to send report
app.post('/send-report', upload.single('image'), async (req, res) => {
  const { description, address, method } = req.body;
  const image = req.file;

  const message = `Sewage Report:\nDescription: ${description}\nAddress: ${address}`;

  try {
    const messageData = {
      body: message,
      from: method === 'whatsapp' ? `whatsapp:${twilioPhoneNumber}` : twilioPhoneNumber,
      to: method === 'whatsapp' ? `whatsapp:${recipientPhoneNumber}` : recipientPhoneNumber
    };

    if (method === 'whatsapp' && image) {
      messageData.mediaUrl = [`http://localhost:${port}/uploads/${image.filename}`];
    }

    await client.messages.create(messageData);
    res.json({ success: true, message: 'Report sent successfully!' });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ success: false, message: 'Failed to send report.' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

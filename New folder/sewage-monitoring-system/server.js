const express = require('express');
const twilio = require('twilio');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Twilio credentials (replace with your own)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
const recipientPhoneNumber = process.env.RECIPIENT_PHONE_NUMBER;

const client = new twilio(accountSid, authToken);

// Endpoint to send SMS
app.post('/send-report', async (req, res) => {
  const { description, address, mapLink } = req.body;

  const message = `Sewage Report:\nDescription: ${description}\nAddress: ${address}\nLocation: ${mapLink}`;

  try {
    await client.messages.create({
      body: message,
      from: twilioPhoneNumber,
      to: recipientPhoneNumber
    });
    res.json({ success: true, message: 'Report sent successfully!' });
  } catch (error) {
    console.error('Error sending SMS:', error);
    res.status(500).json({ success: false, message: 'Failed to send report.' });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

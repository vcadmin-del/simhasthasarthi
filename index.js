const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;
const GUPSHUP_API_URL = 'https://api.gupshup.io/sm/api/v1/msg'; // Example endpoint
const GUPSHUP_API_KEY = 'YOUR_GUPSHUP_API_KEY'; // Replace with your Gupshup API key

// Basic chatbot logic
function getBotResponse(message) {
  const text = message.toLowerCase();
  if (text.includes('hello') || text.includes('hi')) {
    return 'Namaste! Welcome to Simhastha Sarthi, your guide for Simhastha. How can I assist you today?';
  }
  if (text.includes('help')) {
    return 'You can ask me about Simhastha events, schedules, travel info, and more.';
  }
  return 'Sorry, I did not understand that. Please type "help" for assistance.';
}

// Webhook endpoint for Gupshup
app.post('/webhook', async (req, res) => {
  const incoming = req.body;
  const userMsg = incoming.message?.text || '';
  const userId = incoming.sender?.id || '';

  const botReply = getBotResponse(userMsg);

  // Send reply via Gupshup API
  try {
    await axios.post(GUPSHUP_API_URL, {
      channel: 'whatsapp',
      source: 'YOUR_WHATSAPP_NUMBER', // Replace with your WhatsApp number
      destination: userId,
      message: { type: 'text', text: botReply },
    }, {
      headers: {
        'apikey': GUPSHUP_API_KEY,
        'Content-Type': 'application/json',
      },
    });
    res.sendStatus(200);
  } catch (error) {
    console.error('Error sending message:', error.message);
    res.sendStatus(500);
  }
});

app.get('/', (req, res) => {
  res.send('Simhastha Sarthi WhatsApp Chatbot is running.');
});

app.listen(PORT, () => {
  console.log(`Simhastha Sarthi chatbot server running on port ${PORT}`);
});

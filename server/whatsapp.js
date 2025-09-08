const express = require('express');
const { Client, LocalAuth } = require('whatsapp-web.js');
const cors = require('cors');
const qrcode = require('qrcode-terminal');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize WhatsApp client
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true }
});

client.on('qr', (qr) => {
  console.log('Scan this QR code with your WhatsApp:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('WhatsApp client is ready!');
});

client.on('auth_failure', () => {
  console.error('Authentication failed. Please restart and scan QR again.');
});

client.on('disconnected', () => {
  console.log('WhatsApp client disconnected.');
});

client.on('message', async (msg) => {
  try {
    const customerNumber = msg.from; // e.g., '919876543210@c.us'
    const customerMessage = msg.body;

    // Send the message to n8n webhook
    const webhookResponse = await axios.post('https://n8n.graceproductions.store/webhook/portfolio-inquiry', {
      from: customerNumber,
      message: customerMessage,
    });

    // Get the reply from n8n/Gemini (assuming it's in webhookResponse.data.reply)
    const reply =
      webhookResponse.data.reply ||
      webhookResponse.data.message ||
      'Thank you for your message!';

    // Send the reply back to the customer
    await client.sendMessage(customerNumber, reply);
  } catch (err) {
    console.error('Error handling incoming message:', err.message);
  }
});

client.initialize();

// API endpoint to send WhatsApp message
app.post('/api/send-whatsapp', async (req, res) => {
  const { name, phone, message } = req.body;
  if (!phone || !message) {
    return res.status(400).json({ error: 'Phone and message required' });
  }
  try {
    // WhatsApp expects phone numbers in the format: countrycode+number, no '+' or spaces
    const formattedPhone = phone.replace(/\D/g, ''); // Remove non-digits
    await client.sendMessage(`${formattedPhone}@c.us`, `New inquiry from ${name || 'Someone'}:\n${message}`);
    res.json({ status: 'sent' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
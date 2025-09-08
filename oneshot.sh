# create project folder
mkdir gracelens-bot && cd gracelens-bot

# init git
git init
git checkout -b main

# create basic files (docker-compose, bridge, .env example)
cat > docker-compose.yml <<'EOF'
version: '3.8'
services:
  redis:
    image: redis:7-alpine
    restart: unless-stopped
    volumes:
      - redis-data:/data

  n8n:
    image: n8nio/n8n:latest
    restart: unless-stopped
    environment:
      - DB_TYPE=sqlite
      - N8N_HOST=0.0.0.0
      - N8N_PORT=5678
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=${N8N_USER}
      - N8N_BASIC_AUTH_PASSWORD=${N8N_PASSWORD}
      - GENERIC_TIMEZONE=Asia/Kolkata
      - N8N_PROTOCOL=http
    ports:
      - "${N8N_PORT}:5678"
    volumes:
      - n8n-data:/home/node/.n8n
    depends_on:
      - redis

  whatsapp-bridge:
    build: ./bridge
    restart: unless-stopped
    environment:
      - BRIDGE_PORT=3000
      - N8N_WEBHOOK_URL=${N8N_WEBHOOK_PUBLIC}
      - GEMINI_API_KEY=${GEMINI_API_KEY}
    ports:
      - "3000:3000"
    volumes:
      - ./bridge/sessions:/usr/src/app/sessions
      - ./bridge/logs:/usr/src/app/logs

volumes:
  n8n-data:
  redis-data:
EOF

# create bridge folder and files
mkdir -p bridge/sessions bridge/logs
cat > bridge/Dockerfile <<'EOF'
FROM node:18-alpine
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm ci --production
COPY . .
CMD ["node","index.js"]
EOF

cat > bridge/package.json <<'EOF'
{
  "name": "gracelens-whatsapp-bridge",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "start": "node index.js"
  },
  "dependencies": {
    "@open-wa/wa-automate": "^4.0.1",
    "axios": "^1.5.0",
    "express": "^4.18.2",
    "body-parser": "^1.20.2"
  }
}
EOF

cat > bridge/index.js <<'EOF'
/**
 * Minimal WhatsApp bridge using open-wa (wa-automate)
 * - Receives incoming messages and forwards to N8N webhook.
 * - Accepts /send from n8n to send messages back.
 *
 * Configure with env:
 *  - BRIDGE_PORT (default 3000)
 *  - N8N_WEBHOOK_URL (your n8n incoming webhook URL e.g. https://your-n8n.example/webhook/whatsapp)
 *  - (optional) GEMINI_API_KEY (not used by bridge; left for future)
 */

const { create } = require('@open-wa/wa-automate');
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const PORT = process.env.BRIDGE_PORT || 3000;
const N8N_WEBHOOK = process.env.N8N_WEBHOOK_URL || '';
const SESSION_DIR = path.resolve(__dirname, 'sessions');

if (!fs.existsSync(SESSION_DIR)) fs.mkdirSync(SESSION_DIR, { recursive: true });

(async () => {
  const app = express();
  app.use(bodyParser.json());

  const client = await create({
    sessionId: 'gracelens-session',
    multiDevice: true,
    authTimeout: 60,
    licenseKey: '',
    disableSpins: true,
    headless: true,
    useChrome: false,
    // persist session files into sessions volume
    sessionDataPath: SESSION_DIR
  }).catch(err => {
    console.error('open-wa create error', err);
    process.exit(1);
  });

  console.log('WA client ready');

  // Forward incoming messages to n8n webhook
  client.onMessage(async message => {
    try {
      const payload = {
        sessionId: 'gracelens-session',
        from: message.from,
        author: message.author || null,
        text: message.body || (message.caption || ''),
        messageId: message.id && message.id.id,
        isMedia: message.isMedia || false,
        timestamp: message.t
      };
      if (N8N_WEBHOOK) {
        await axios.post(N8N_WEBHOOK, payload, { timeout: 5000 }).catch(e => {
          console.error('Error forwarding to n8n', e.message);
        });
      } else {
        console.log('N8N_WEBHOOK not set. Received:', payload);
      }
    } catch (err) {
      console.error('onMessage handler error', err);
    }
  });

  // endpoint for n8n to send message
  app.post('/send', async (req, res) => {
    const { to, text } = req.body;
    if (!to || !text) return res.status(400).json({ ok: false, error: 'to and text required' });
    try {
      await client.sendText(to, text);
      return res.json({ ok: true });
    } catch (err) {
      console.error('send error', err);
      return res.status(500).json({ ok: false, error: err.message });
    }
  });

  app.get('/health', (req, res) => res.json({ ok: true, ready: !!client }));

  app.listen(PORT, () => console.log('Bridge listening on', PORT));
})();
EOF

# create .env.example
cat > .env.example <<'EOF'
# Copy to .env and fill values
N8N_USER=admin
N8N_PASSWORD=changeme
N8N_PORT=5678
N8N_WEBHOOK_PUBLIC=https://your-n8n.example/webhook/whatsapp  # replace when you have public n8n domain
GEMINI_API_KEY=your_gemini_api_key_here
EOF

# create README quick start
cat > README.md <<'EOF'
# GraceLens WhatsApp → n8n Bridge + Docker Compose

Steps:
1. copy .env.example to .env and update values
2. Build and start:
   docker compose up -d --build
3. Open the bridge logs to scan QR (if required) and check readiness:
   docker compose logs -f whatsapp-bridge

Note: Use a reverse proxy (nginx / Caddy) or port-forwarding to expose n8n securely.
EOF

# commit
git add .
git commit -m "bootstrap: docker-compose + whatsapp bridge skeleton"

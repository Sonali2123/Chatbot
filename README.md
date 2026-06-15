# Chatbot

A simple Node.js chatbot project with a server and CLI client.

## Project structure

- `server/`
  - `index.js` - Express API server
  - `routes/chat.js` - chat endpoint
  - `services/aiService.js` - AI response logic
- `client/cli.js` - CLI client for sending chat messages
- `.env` - environment variables

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create or update `.env` if needed.

## Run

Start the server:

```bash
npm start
```

Start the CLI client in a separate terminal:

```bash
npm run cli
```

Then type messages and press Enter. Type `exit` to quit.

## Notes

- `server/services/aiService.js` currently returns a sample reply.
- Replace it with a real AI provider integration if desired.

const http = require('http');
const app = require('./app');
const connectDb = require('./config/db');
const { PORT } = require('./config/env');

const server = http.createServer(app);

async function start() {
  try {
    await connectDb();
    server.listen(PORT, () => {
      console.log(`MTR-O SHOP API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();

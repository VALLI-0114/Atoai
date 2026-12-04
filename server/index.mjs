import http from 'node:http';
import { handleRequest } from './handler.mjs';

const PORT = Number(process.env.API_PORT || 4000);
const server = http.createServer((req, res) => {
  void handleRequest(req, res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`A to AI API server listening on http://127.0.0.1:${PORT}`);
});

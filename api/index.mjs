import { handleRequest } from '../server/handler.mjs';

export const config = {
  maxDuration: 60,
};

export default async function handler(req, res) {
  return handleRequest(req, res);
}

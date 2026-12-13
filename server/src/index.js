import { app } from './app.js';

if (!process.env.TOKEN_SECRET) {
  console.error('Set TOKEN_SECRET in server/.env first.');
  process.exit(1);
}
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`SkillSwap API running on http://localhost:${port}`));
const express = require('express');
const cors = require('cors');

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

// your routes stay below
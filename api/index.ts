import express, { Request, Response } from 'express';
import serverless from 'serverless-http';

const app = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from Express + TypeScript on Vercel!');
});

// ✅ DEFAULT EXPORT required by Vercel
export default serverless(app);
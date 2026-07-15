import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import multer from 'multer';
import { PrismaClient } from '@prisma/client';
import path from 'node:path';
import fs from 'node:fs';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT ?? 3001;
const UPLOAD_DIR = path.resolve(process.cwd(), '../../uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const upload = multer({ dest: UPLOAD_DIR });

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/templates', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Missing file' });
      return;
    }
    const template = await prisma.template.create({
      data: {
        name: req.body.name ?? req.file.originalname,
        originalName: req.file.originalname,
        filePath: req.file.path,
      },
    });
    res.json(template);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create template' });
  }
});

app.get('/api/templates', async (_req, res) => {
  try {
    const templates = await prisma.template.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(templates);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list templates' });
  }
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

export default app;

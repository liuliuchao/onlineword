import { describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../src/app';

describe('smoke', () => {
  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('POST /api/templates without file returns 400', async () => {
    const res = await request(app).post('/api/templates');
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: 'Missing file' });
  });
});

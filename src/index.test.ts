import assert from 'node:assert/strict';
import { test } from 'node:test';
import app from './app.js';

test('GET / returns the greeting as plain text', async () => {
  const response = await app.request('/');

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /^text\/plain\b/);
  assert.equal(await response.text(), 'Hello Hono!');
});

test('GET on an unknown route returns 404', async () => {
  const response = await app.request('/missing');

  assert.equal(response.status, 404);
});

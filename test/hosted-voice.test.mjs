import assert from 'node:assert/strict';
import { test } from 'node:test';
import { POST } from '../api/voice/speak.mjs';
import { GET } from '../api/voice/status.mjs';

test('hosted voice stays in the browser, even when a provider key is configured', async (t) => {
  const previous = process.env.VETTA_API_KEY;
  process.env.VETTA_API_KEY = 'test-placeholder-not-a-credential';
  t.after(() => {
    if (previous === undefined) delete process.env.VETTA_API_KEY;
    else process.env.VETTA_API_KEY = previous;
  });
  const fetch = t.mock.method(globalThis, 'fetch', () => {
    throw new Error('Hosted browser voice must not fetch an upstream resource');
  });

  const status = GET();
  assert.equal(status.status, 200);
  assert.equal(status.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await status.json(), {
    provider: 'browser', configured: false, source: 'none', fallback: 'browser',
  });

  const response = POST();
  assert.equal(response.status, 410);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { error: 'browser_voice_only' });
  assert.equal(fetch.mock.callCount(), 0);
});

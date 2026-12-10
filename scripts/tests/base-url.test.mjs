import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveApiBase } from '../../src/api/base-url.mjs';

test('development default remains loopback', () => assert.equal(resolveApiBase(undefined), 'http://localhost:8000'));
test('production requires explicit configuration', () => assert.throws(() => resolveApiBase(undefined, true)));
test('blank production configuration is rejected', () => assert.throws(() => resolveApiBase('  ', true)));
test('HTTPS origin normalized before path concatenation', () => assert.equal(resolveApiBase(' https://api.example.org/ ', true), 'https://api.example.org'));
test('loopback explicitly supported for full-stack E2E', () => assert.equal(resolveApiBase('http://localhost:8000/', true), 'http://localhost:8000'));
test('IPv6 loopback supported', () => assert.equal(resolveApiBase('http://[::1]:8000'), 'http://[::1]:8000'));
for (const [name, value] of [
  ['public plaintext HTTP', 'http://api.example.org'],
  ['relative URL', '/api'],
  ['credentials', 'https://user:password@example.org'],
  ['query', 'https://example.org?token=redacted'],
  ['fragment', 'https://example.org#x'],
  ['path', 'https://example.org/api'],
  ['executable protocol', 'javascript:alert(1)'],
]) test('rejects ' + name, () => assert.throws(() => resolveApiBase(value, true)));

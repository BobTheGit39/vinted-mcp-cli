import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getUserAgent, DEFAULT_USER_AGENT } from '../dist/client/user-agent.js';

test('defaults to the built-in Chrome user agent', () => {
  assert.equal(getUserAgent({}), DEFAULT_USER_AGENT);
  assert.match(DEFAULT_USER_AGENT, /^Mozilla\/5\.0 .*Chrome\/\d+/);
});

test('VINTED_USER_AGENT overrides the default and is trimmed', () => {
  assert.equal(getUserAgent({ VINTED_USER_AGENT: '  MyAgent/1.0  ' }), 'MyAgent/1.0');
});

test('blank or whitespace-only value falls back to the default', () => {
  assert.equal(getUserAgent({ VINTED_USER_AGENT: '' }), DEFAULT_USER_AGENT);
  assert.equal(getUserAgent({ VINTED_USER_AGENT: '   ' }), DEFAULT_USER_AGENT);
});

test('rejects control characters instead of sending a corrupt header', () => {
  assert.throws(() => getUserAgent({ VINTED_USER_AGENT: 'a\r\nX-Evil: 1' }), /control characters/);
  assert.throws(() => getUserAgent({ VINTED_USER_AGENT: 'a\u0000b' }), /control characters/);
});

test('reads process.env by default', () => {
  const prev = process.env.VINTED_USER_AGENT;
  try {
    process.env.VINTED_USER_AGENT = 'FromEnv/2';
    assert.equal(getUserAgent(), 'FromEnv/2');
  } finally {
    if (prev === undefined) delete process.env.VINTED_USER_AGENT; else process.env.VINTED_USER_AGENT = prev;
  }
});

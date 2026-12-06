#!/usr/bin/env node
// Signs in for lesson voice recording with the Owner's own JR account through the browser
// (desktop-sso, client staff-skills): opens the authorization page, waits for "允许",
// writes the token to ~/.jr-omni/classroom-voice-jwt (600). No credential is read from the browser.
import { createHash, randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os'; import path from 'node:path';
const base = (process.env.PROD_API_BASE || 'https://api.jiangren.com.au').replace(/\/$/, '');
const out = path.join(os.homedir(), '.jr-omni', 'classroom-voice-jwt');
const b64 = (b) => Buffer.from(b).toString('base64url');
const codeVerifier = b64(randomBytes(32)), requestId = b64(randomBytes(32));
const codeChallenge = b64(createHash('sha256').update(codeVerifier).digest());
const start = await fetch(`${base}/desktop-sso/requests`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-jr-desktop-site': 'https://jracademy.ai' }, body: JSON.stringify({ requestId, codeChallenge, client: 'staff-skills' }) });
if (!start.ok) { console.error('start failed', start.status, await start.text()); process.exit(1); }
const { authorizationUrl, expiresIn = 600, pollInterval = 2 } = await start.json();
console.log(`AUTH_URL ${authorizationUrl}`);
spawn('open', [authorizationUrl], { stdio: 'ignore', detached: true }).unref();
const deadline = Date.now() + expiresIn * 1000;
while (Date.now() < deadline) {
  await new Promise((r) => setTimeout(r, pollInterval * 1000));
  const res = await fetch(`${base}/desktop-sso/token`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ requestId, codeVerifier }) });
  if (!res.ok) { console.error('exchange failed', res.status); process.exit(1); }
  const body = await res.json();
  if (body.status === 'pending') continue;
  if (body.status !== 'approved' || !body.token) { console.error('not approved:', body.status); process.exit(1); }
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, body.token, { mode: 0o600 });
  const role = JSON.parse(Buffer.from(body.token.split('.')[1], 'base64url').toString()).role;
  console.log(`SIGNED_IN role=${role} file=${out}`); process.exit(0);
}
console.error('timed out'); process.exit(1);

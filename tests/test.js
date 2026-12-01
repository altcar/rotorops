// AeroOps API smoke test
// Usage: BASE_URL=https://rotorops.hheylau.workers.dev node test.js

const BASE = process.env.BASE_URL || 'https://rotorops.hheylau.workers.dev';

let passed = 0, failed = 0;
function check(name, cond, detail) {
  if (cond) { passed++; console.log(`  ✓ ${name}`); }
  else { failed++; console.log(`  ✗ ${name}${detail ? ' — ' + detail : ''}`); }
}

async function json(method, path, body) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(BASE + path, opts);
  let d = null;
  try { d = await r.json(); } catch (e) {}
  return { status: r.status, data: d };
}

(async () => {
  console.log(`\nAeroOps smoke test — ${BASE}\n`);

  // 1. Health
  console.log('Health');
  const h = await json('GET', '/health');
  check('GET /health returns 200', h.status === 200);
  check('service name is AeroOps', h.data && h.data.service === 'AeroOps');
  check('status is ok', h.data && h.data.status === 'ok');

  // 2. Pilot
  console.log('\nPilots');
  const p = await json('POST', '/pilots', { name: 'Test Pilot' });
  check('POST /pilots creates pilot', p.status === 201 && p.data.ok);
  const pilotId = p.data.pilot && p.data.pilot.id;

  // 3. Vehicle
  console.log('\nVehicles');
  const v = await json('POST', '/vehicles', { name: 'Test Quad', frame_type: 'quad_x', pilot_id: pilotId });
  check('POST /vehicles creates vehicle', v.status === 201 && v.data.ok);
  const vehicleId = v.data.vehicle && v.data.vehicle.id;

  // 4. Session
  console.log('\nSessions');
  const s = await json('POST', '/sessions', { vehicle_id: vehicleId });
  check('POST /sessions creates session', s.status === 201 && s.data.ok);
  const sessionId = s.data.session && s.data.session.id;

  // 5. Telemetry
  console.log('\nTelemetry');
  const samples = [];
  for (let i = 0; i < 100; i++) {
    samples.push({ ts: i, roll: Math.sin(i * 0.1) * 5, pitch: Math.cos(i * 0.1) * 3, yaw: i * 0.5, gx: Math.sin(i * 0.3) * 10, gy: Math.cos(i * 0.3) * 10, gz: 0, ax: 0, ay: 0, az: 1, vbat: 12.4 });
  }
  const t = await json('POST', '/telemetry', { session_id: sessionId, samples });
  check('POST /telemetry ingests samples', t.status === 200 && t.data.ok && t.data.ingested === 100);
  const tg = await json('GET', `/telemetry/${sessionId}?limit=10`);
  check('GET /telemetry/:id returns samples', tg.status === 200 && tg.data.samples.length === 10);

  // 6. Fusion
  console.log('\nSensor Fusion');
  const f = await json('POST', '/fusion', { session_id: sessionId });
  check('POST /fusion runs Madgwick', f.status === 200 && f.data.method === 'madgwick');
  check('fusion returns estimates', f.data.estimates && f.data.estimates.length > 0);

  // 7. Tuning
  console.log('\nPID Tuning');
  const tu = await json('POST', '/tune', { session_id: sessionId, axis: 'roll' });
  check('POST /tune runs tuning', tu.status === 200 && tu.data.ok);
  check('tuning returns PID gains', tu.data.tuning && tu.data.tuning.recommended.pid);
  check('tuning returns filter cutoff', tu.data.tuning && tu.data.tuning.recommended.gyro_filter_hz > 0);
  const tuneId = tu.data.tuning && tu.data.tuning.id;
  const tg2 = await json('GET', `/tune/${tuneId}`);
  check('GET /tune/:id returns result', tg2.status === 200 && tg2.data.tuning);

  // 8. Audit
  console.log('\nAudit');
  const a = await json('GET', '/audit?entity=sessions');
  check('GET /audit returns entries', a.status === 200 && a.data.count > 0);
  check('audit entries are hash-chained', a.data.entries && a.data.entries.every(e => e.hash && e.prev_hash));

  // 9. Allowlist
  console.log('\nAllowlist');
  const al = await json('GET', '/allowlist');
  check('GET /allowlist returns list', al.status === 200 && Array.isArray(al.data.allowlist));

  // 10. Copilot
  console.log('\nAI Copilot');
  const cp = await json('POST', '/copilot', { message: 'What is a PID controller?', session_id: sessionId });
  check('POST /copilot returns reply', cp.status === 200 && typeof cp.data.reply === 'string' && cp.data.reply.length > 0);

  // 11. MCP
  console.log('\nMCP');
  const m1 = await json('POST', '/mcp', { jsonrpc: '2.0', id: 1, method: 'tools/list' });
  check('MCP tools/list returns tools', m1.status === 200 && m1.data.result.tools.length >= 5);
  const m2 = await json('POST', '/mcp', { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'get_telemetry', arguments: { session_id: sessionId } } });
  check('MCP tools/call works', m2.status === 200 && m2.data.result.content);

  // 12. Demo
  console.log('\nDemo');
  const dm = await json('POST', '/demo');
  check('POST /demo seeds data', dm.status === 200 && dm.data.ok);
  check('demo returns tuning', dm.data.demo && dm.data.demo.tuning);

  // 13. Dashboard
  console.log('\nDashboard');
  const dash = await fetch(BASE + '/dashboard');
  check('GET /dashboard returns 200', dash.status === 200);
  const html = await dash.text();
  check('dashboard has audit viewer', html.includes('Audit Log'));

  // 14. 404
  console.log('\nError handling');
  const nf = await json('GET', '/nonexistent');
  check('unknown path returns 404', nf.status === 404);

  console.log(`\n${'='.repeat(50)}`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`${'='.repeat(50)}\n`);
  process.exit(failed > 0 ? 1 : 0);
})();
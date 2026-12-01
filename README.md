# AeroOps — Flight Operations Gateway for Drone & Robotics Enthusiasts

[![Deploy](https://github.com/altcar/rotorops/actions/workflows/deploy.yml/badge.svg)](https://github.com/altcar/rotorops/actions/workflows/deploy.yml)
[![Pages](https://github.com/altcar/rotorops/actions/workflows/pages.yml/badge.svg)](https://github.com/altcar/rotorops/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Docker](https://img.shields.io/badge/Docker-ghcr.io-2496ED?logo=docker&logoColor=white)](https://ghcr.io/altcar/rotorops)
[![MCP](https://img.shields.io/badge/MCP-JSON--RPC-8b5cf6)](https://aeroops.hheylau.workers.dev/mcp)

**Live service:** https://aeroops.hheylau.workers.dev

AeroOps is a cloud backend gateway for drone and robotics fleets. It ingests telemetry, runs sensor fusion (Madgwick AHRS), performs PID auto-tuning from flight logs, provides an AI copilot, and maintains a tamper-evident audit trail.

## Features

- **Pilot & vehicle registry** — multi-pilot, multi-vehicle, multi-frame (quad/hex/fixed-wing/rover/arm)
- **Flight sessions** — start/end, sample rate, notes, status tracking
- **Telemetry ingestion** — batched samples (roll/pitch/yaw, gyro, accel, GPS, battery, RSSI, motors), validated, capped at 5k/session
- **Sensor fusion** — Madgwick AHRS → roll/pitch/yaw estimates from raw IMU data
- **Control tuning** — FFT gyro analysis (resonance detection), Ziegler-Nichols PID suggestion, gyro/D-term filter cutoffs, step-response metrics
- **AI copilot** — Workers AI (mistral-7b), context-aware with session telemetry
- **Audit log** — SHA-256 hash-chained, tamper-evident trail
- **Allowlist** — API-key based access control
- **MCP server** — JSON-RPC for AI agent integration (list_vehicles, get_telemetry, run_fusion, run_tuning, get_audit)
- **Rate limiting** — 60 req/min per key

## Market gap

Existing tools are either closed SaaS (FPVTune) or offline CLI (smarttune-cli). AeroOps is an open, cloud-native gateway combining telemetry, sensor fusion, control tuning, AI copilot, and audit — for hobbyist and commercial drone/robot builders.

## Architecture

- **Runtime:** Cloudflare Workers (serverless, edge)
- **Storage:** Workers KV (audit, telemetry, config)
- **AI:** Workers AI (mistral-7b-instruct)
- **Protocol:** REST + JSON-RPC (MCP)
- **Deploy:** Cloudflare Builds (git-connected, no API token needed)

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Service health |
| GET/POST | `/pilots` | Pilot registry |
| GET/POST | `/vehicles` | Vehicle registry |
| GET/POST/PUT | `/sessions` | Flight sessions |
| POST | `/telemetry` | Ingest telemetry samples |
| GET | `/telemetry/:id` | Get telemetry samples |
| POST | `/fusion` | Run Madgwick sensor fusion |
| POST | `/tune` | Run PID tuning analysis |
| GET | `/tune/:id` | Get tuning result |
| POST | `/copilot` | AI copilot chat |
| GET | `/audit` | Hash-chained audit log |
| GET/POST | `/allowlist` | Access control |
| POST | `/mcp` | MCP JSON-RPC endpoint |
| GET | `/dashboard` | Audit + rulebook approval (minimal UI) |

## Live demo

```bash
curl -X POST https://rotorops.hheylau.workers.dev/demo
```

Seeds a synthetic 200-sample flight, runs Madgwick fusion and PID tuning, and returns the results. Open the [dashboard](https://rotorops.hheylau.workers.dev/dashboard) to inspect the audit log.

## Testing

```bash
# Smoke test against the live service
node tests/test.js

# Or against a local URL
BASE_URL=http://localhost:8787 node tests/test.js
```

25 tests covering health, pilots, vehicles, sessions, telemetry, fusion, tuning, audit, allowlist, copilot, MCP, demo, dashboard, and error handling.

### Docker

```bash
docker build -t aeroops-test .
docker run --rm -e BASE_URL=https://rotorops.hheylau.workers.dev aeroops-test
```

The `Docker Build & Smoke Test` GitHub Actions workflow builds the image and retries the test suite up to 3 times.

## Deployment

### Automatic (Cloudflare Builds — git connected)
Push to `main` with changes in `worker/` triggers automatic deploy via Cloudflare Builds.
No API token needed — the build is connected directly to the GitHub repository.

### Docker (alternative)
```bash
docker build -t aeroops ./worker
docker run -p 8787:8787 aeroops
```

### Manual
```bash
cd worker
wrangler deploy
```

## Docker

A Dockerfile is included for containerized deployment:

```bash
docker build -t ghcr.io/altcar/aeroops:latest .
docker push ghcr.io/altcar/aeroops:latest
```

## Hardware

Any MAVLink-capable flight controller (PX4, ArduPilot, Betaflight) or ESP32/Arduino with IMU (MPU6050/ICM-20948) + GPS + baro. The gateway is protocol-agnostic (JSON telemetry schema).

## Business

**Contact:** [connecti@shalev.eu.org](mailto:connecti@shalev.eu.org)
**GitHub:** [github.com/altcar](https://github.com/altcar)
**LinkedIn:** [linkedin.com/in/shalevl](https://www.linkedin.com/in/shalevl/)
**Location:** Bristol, UK

Built by Shalev Lau — Robotics @ Bristol, co-founder @ METER, previously VapeDrop.

## License

MIT
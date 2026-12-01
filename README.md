# RotorOps — Flight Operations Gateway for Drone & Robotics Enthusiasts

[![Deploy](https://github.com/altcar/rotorops/actions/workflows/deploy.yml/badge.svg)](https://github.com/altcar/rotorops/actions/workflows/deploy.yml)

**Live service:** https://rotorops.hheylau.workers.dev

RotorOps is a cloud backend gateway for drone and robotics fleets. It ingests telemetry, runs sensor fusion (Madgwick AHRS), performs PID auto-tuning from flight logs, provides an AI copilot, and maintains a tamper-evident audit trail.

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

Existing tools are either closed SaaS (FPVTune) or offline CLI (smarttune-cli). RotorOps is an open, cloud-native gateway combining telemetry, sensor fusion, control tuning, AI copilot, and audit — for hobbyist and commercial drone/robot builders.

## Architecture

- **Runtime:** Cloudflare Workers (serverless, edge)
- **Storage:** Workers KV (audit, telemetry, config)
- **AI:** Workers AI (mistral-7b-instruct)
- **Protocol:** REST + JSON-RPC (MCP)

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
| GET | `/audit` | Audit log (hash-chained) |
| GET/POST | `/allowlist` | Access control |
| POST | `/mcp` | MCP JSON-RPC endpoint |

## Deployment

### Automatic (GitHub Actions)
Push to `main` with changes in `worker/` triggers automatic deploy via GitHub Actions.

Required secrets:
- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Workers edit permission
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID

### Manual
```bash
cd worker
wrangler deploy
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
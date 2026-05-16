# CNS — Multi-Hop Quantum-Secure Messaging Simulator

A full-stack educational simulator for **BB84 quantum key distribution** and **AES-256-CBC encrypted multi-hop routing**, complete with live attack simulation and a React dashboard.

---

## Overview

CNS models a multi-hop network where each node independently:

1. Negotiates a fresh **BB84 quantum key** with the next hop
2. **Decrypts** the incoming packet with the previous key
3. **Re-encrypts** it with the new key and forwards it
4. Detects **attacks** (eavesdropping, MITM, replay) and triggers rerouting

A React + Vite frontend polls the Flask API in real time, showing hop-by-hop BB84 basis tables, AES previews, error rates, and a live event log. A step-through **teaching mode** lets you walk through each phase interactively.

---

## Architecture

```
Sender ──BB84──► Node 1 ──BB84──► Node 2 ──BB84──► Node 3 ──TCP──► Receiver
                    │                 │                 │
                    └─────────────────┴─────────────────┘
                              Attack Detector / Router
                                        │
                                   Flask API (:5000)
                                        │
                               React Dashboard (Vite)
```

Full layer-by-layer breakdown is in [`ARCHITECTURE.md`](ARCHITECTURE.md).

---

## Features

| Feature | Details |
|---|---|
| **BB84 QKD** | Bit generation, basis selection, sifting, error-rate calculation per hop |
| **AES-256-CBC** | Encrypt/decrypt at every hop using derived BB84 keys |
| **Attack Modes** | `normal`, `eavesdrop`, `mitm`, `replay` — toggle from the dashboard |
| **Attack Detection** | Error threshold (15%), nonce replay (60 s TTL), MITM flag |
| **Auto-Rerouting** | Router blocks offending node and recalculates the active route |
| **Teaching Mode** | Step through BB84 basis tables and AES IV/ciphertext previews per node |
| **Two-Laptop Demo** | Run receiver on a separate machine over Wi-Fi |
| **Full Test Suite** | `pytest` covers every backend module |

---

## Prerequisites

| Tool | Version |
|---|---|
| Python | ≥ 3.10 |
| Node.js | ≥ 20 |
| npm | ≥ 10 |

---

## Quick Start

### 1 — Clone and set up Python environment

```powershell
git clone <repo-url>
cd cns

python -m venv venv
.\venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

### 2 — Start the receiver (TCP endpoint)

Open a dedicated terminal:

```powershell
python -m backend.receiver
```

The receiver listens on `127.0.0.1:5004` by default.

### 3 — Start the Flask API server

```powershell
python -m backend.app
```

API available at `http://127.0.0.1:5000/api/`.

### 4 — Start the React frontend (dev)

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

---

## Two-Laptop Wi-Fi Demo

Run the **receiver** on Laptop B:

```powershell
# Laptop B
python -m backend.receiver
```

Edit `backend/config.py` on Laptop A:

```python
HOST        = "0.0.0.0"          # Laptop B: bind to all interfaces
RECEIVER_IP = "192.168.x.x"      # Laptop A: Laptop B's Wi-Fi IPv4
```

Allow Python through Windows Firewall on Laptop B for port `5004`.

---

## Configuration

All tuneable values live in [`backend/config.py`](backend/config.py):

| Key | Default | Description |
|---|---|---|
| `HOST` | `127.0.0.1` | Receiver bind address |
| `RECEIVER_IP` | `127.0.0.1` | IP the nodes forward to |
| `API_PORT` | `5000` | Flask API port |
| `NODE_PORTS` | `5001–5004` | Per-node and receiver TCP ports |
| `ERROR_THRESHOLD` | `0.15` | BB84 error rate to trigger attack detection |
| `NONCE_TTL_SECONDS` | `60` | Replay attack nonce cache TTL |
| `BB84_KEY_BITS` | `256` | Target AES key length in bits |
| `EAVESDROP_BIT_FLIP_RATE` | `1.0` | Fraction of bits flipped in eavesdrop mode |

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/events` | Full structured event log |
| `POST` | `/api/send` | Send a message: `{"message": "..."}` |
| `POST` | `/api/attack` | Set attack mode: `{"mode": "eavesdrop"}` |
| `POST` | `/api/reset` | Clear all state and logs |
| `GET` | `/api/status` | Current node statuses (active / blocked) |

---

## Running Tests

```powershell
pytest
```

Tests cover all backend modules and do not require a live receiver socket or a second machine.

---

## Project Structure

```
cns/
├── backend/
│   ├── app.py              # Flask API (thin shell only)
│   ├── config.py           # All ports, IPs, thresholds
│   ├── bb84.py             # BB84 QKD simulation
│   ├── crypto_utils.py     # AES-256-CBC helpers
│   ├── attack_detector.py  # Detection: error rate, nonce, MITM
│   ├── router.py           # Routing table and rerouting
│   ├── logger.py           # In-memory structured event store
│   ├── sender.py           # Message entry point
│   ├── node.py             # Generic hop processor
│   └── receiver.py         # TCP receiver and final decrypt
├── frontend/
│   └── src/
│       ├── App.jsx                    # Root polling loop
│       ├── api/client.js              # All fetch() calls
│       └── components/
│           ├── HopFlow.jsx
│           ├── MetricCards.jsx
│           ├── LiveLog.jsx
│           ├── ErrorRateBar.jsx
│           ├── AttackControls.jsx
│           └── NodeSimulation.jsx     # BB84/AES step mode
├── tests/                 # pytest suite
├── ARCHITECTURE.md        # Full layer responsibility map
├── DECISIONS.md           # Design decision log
└── requirements.txt
```

---

## Tech Stack

**Backend**
- Python 3.10+
- Flask 3.x
- `cryptography` 42.x (AES-256-CBC)

**Frontend**
- React 19
- Vite 7
- lucide-react (icons)

---

## License

MIT

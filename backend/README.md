# VitaSave Backend

FastAPI + SQLAlchemy backend for the VitaSave Flutter app.

---

## Project layout

```
backend/
├── app/
│   ├── main.py                  # FastAPI application factory
│   ├── api/v1/endpoints/        # Domain routers (auth, users, …)
│   ├── core/                    # Settings, security helpers, dependencies
│   ├── db/                      # SQLAlchemy session & declarative base
│   ├── models/                  # ORM models
│   ├── schemas/                 # Pydantic request / response schemas
│   └── services/                # Business logic & mock adapters
├── alembic/                     # Database migrations
│   └── versions/                # Migration scripts (0001 → 0003)
├── tests/                       # pytest test suite
├── .env.example                 # Environment variable template
├── alembic.ini                  # Alembic configuration
└── requirements.txt             # Python dependencies
```

---

## Prerequisites

| Tool | Minimum version |
|------|----------------|
| Python | 3.11 |
| pip | 23 |

---

## 1 — Environment setup

```bash
# From the repo root, enter the backend directory
cd backend

# Create and activate a virtual environment
python3 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

---

## 2 — Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and set values appropriate for your machine:

```dotenv
APP_NAME=VitaSave API
APP_ENV=development
APP_DEBUG=true
APP_VERSION=0.1.0
API_V1_PREFIX=/api/v1
SECRET_KEY=change-me-to-a-long-random-string   # ← change this
ACCESS_TOKEN_EXPIRE_MINUTES=60
DATABASE_URL=sqlite:///./vitasave.db
```

> **SECRET_KEY** — generate a strong value with:
> ```bash
> python3 -c "import secrets; print(secrets.token_hex(32))"
> ```

---

## 3 — Run database migrations

The project ships with three Alembic migrations that build the full schema.
Run them once before the first start, and again after pulling new migration files:

```bash
# Still inside backend/ with the venv active
alembic upgrade head
```

Expected output:
```
INFO  [alembic.runtime.migration] Running upgrade  -> 0001, initial core auth
INFO  [alembic.runtime.migration] Running upgrade 0001 -> 0002, user care records
INFO  [alembic.runtime.migration] Running upgrade 0002 -> 0003, marketplace and support
```

---

## 4 — Start the development server

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

| Flag | Purpose |
|------|---------|
| `--host 0.0.0.0` | Listens on **all** network interfaces — required for physical device access |
| `--port 8000` | Default port (change if something else occupies it) |
| `--reload` | Auto-restarts on code changes |

The server is ready when you see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

Interactive API docs are available at:
- Swagger UI → `http://localhost:8000/api/v1/docs`
- ReDoc      → `http://localhost:8000/api/v1/redoc`

---

## 5 — Expose the server to a physical device

Your phone and your dev machine must be on the **same Wi-Fi network**.

### Step 1 — Find your machine's local IP

**Linux**
```bash
hostname -I | awk '{print $1}'
# or
ip -4 addr show | grep "inet " | grep -v 127 | awk '{print $2}' | cut -d/ -f1
```

**macOS**
```bash
ipconfig getifaddr en0
```

**Windows (PowerShell)**
```powershell
(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' }).IPAddress
```

Take note of the IP on your LAN interface — typically `192.168.x.x` or `10.x.x.x`.

### Step 2 — Verify the device can reach the server

On your phone's browser (connected to the same Wi-Fi) open:
```
http://<YOUR_MACHINE_IP>:8000/api/v1/docs
```

You should see the Swagger UI. If you cannot reach it, open the port in your firewall:

```bash
# Linux (ufw)
sudo ufw allow 8000/tcp
```

### Step 3 — Run the Flutter app pointed at your machine

**Option A — pass via `--dart-define` (recommended, no file changes)**
```bash
flutter run --dart-define=VITASAVE_API_BASE_URL=http://<YOUR_MACHINE_IP>:8000/api/v1
```

**Option B — edit `api_config.dart` directly** *(local testing only — do not commit)*

Open `lib/services/api_config.dart` and update `defaultValue`:
```dart
class ApiConfig {
  static const String baseUrl = String.fromEnvironment(
    'VITASAVE_API_BASE_URL',
    defaultValue: 'http://<YOUR_MACHINE_IP>:8000/api/v1',
  );
}
```

> **Why not `localhost` or `10.0.2.2` on a real device?**
> - `localhost` on the phone resolves to the phone itself, not your computer.
> - `10.0.2.2` is the Android emulator's special alias for the host machine — it does **not** work on real hardware.
> - You must use the actual LAN IP of the machine running uvicorn.

---

## 6 — Useful one-liners

```bash
# Check what is already running on port 8000
lsof -i :8000

# Kill whatever is on port 8000
kill -9 $(lsof -ti :8000)

# Confirm the server is reachable from the terminal
curl -s -o /dev/null -w "%{http_code}" http://<YOUR_MACHINE_IP>:8000/api/v1/docs
# Expected: 200

# Run the test suite
pytest tests/ -v
```

---

## 7 — Common errors

| Error | Likely cause | Fix |
|-------|-------------|-----|
| `Connection refused` on device | Firewall blocking port 8000 | `sudo ufw allow 8000/tcp` |
| `Connection refused` on device | Server bound to `127.0.0.1` only | Always pass `--host 0.0.0.0` to uvicorn |
| `SocketException: Connection timed out` in Flutter | Wrong IP in `VITASAVE_API_BASE_URL` | Re-check `hostname -I` and update the value |
| `alembic: command not found` | venv not active | `source .venv/bin/activate` |
| `ModuleNotFoundError: No module named 'app'` | Not running from `backend/` directory | `cd backend`, then re-run the command |
| `Table already exists` | DB created manually before migrations | Delete `vitasave.db`, then `alembic upgrade head` |

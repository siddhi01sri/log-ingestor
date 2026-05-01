# Log Ingestor

Backend API for log ingestion and search.

## Run

Create `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/log_ingester
```

Install and start:

```sh
npm install
npm run dev
```

Host:

```text
http://localhost:3000
```

## APIs

Health:

```text
GET /health
```

Create log:

```text
POST /api/logs
```

Body:

```json
{
  "level": "error",
  "message": "Failed to connect to DB",
  "resourceId": "server-1234",
  "timestamp": "2023-09-15T08:00:00Z",
  "traceId": "abc-xyz-123",
  "spanId": "span-456",
  "commit": "5e5342f",
  "metadata": {
    "parentResourceId": "server-0987"
  }
}
```

Get logs:

```text
GET /api/logs
```

Search examples:

```text
GET /api/logs?level=error
GET /api/logs?message=Failed
GET /api/logs?resourceId=server-1234
GET /api/logs?startDate=2025-09-10T00:00:00Z&endDate=2025-09-15T23:59:59Z
GET /api/logs?q=database
```

Get single log:

```text
GET /api/logs/:id
```

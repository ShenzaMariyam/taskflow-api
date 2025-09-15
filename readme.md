# Kalvium TaskFlow API

## Run locally
1. Clone repo
2. Install dependencies: `npm install`
3. Start server: `npm start`
4. Open http://localhost:3000/api/tasks

## API Endpoints
### POST /api/tasks
Create a task. Example:
```json
{
  "title": "Finish assignment",
  "description": "Deploy API to Render",
  "priority": "high"
}

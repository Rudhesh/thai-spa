# thai-spa

## Local development

Run the backend and frontend in separate terminals from the project root:

```powershell
npm run dev:server
npm run dev:client
```

## Vercel deployment

Deploy this repo as two Vercel projects:

1. Backend project
   Root Directory: `server`
2. Frontend project
   Root Directory: `client`

### Backend settings

- Framework: Node.js / Express
- Environment variable:
  - `CLIENT_ORIGIN=https://your-frontend-domain.vercel.app`

Test after deploy:

- `/api/health`
- `/api/site-content`

### Frontend settings

- Framework: Vite
- Environment variable:
  - `VITE_API_BASE_URL=https://your-backend-domain.vercel.app/api`

The frontend already supports direct SPA routing with `client/vercel.json`.

### Deployment order

1. Deploy `server`
2. Copy the backend URL
3. Deploy `client` with `VITE_API_BASE_URL`
4. Update backend `CLIENT_ORIGIN` to the final frontend URL
5. Redeploy backend

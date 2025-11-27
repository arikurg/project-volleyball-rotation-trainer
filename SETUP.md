# Setup Guide

## Quick Start

1. **Install dependencies**:
```bash
npm run install-all
```

2. **Set up MongoDB**:
   - Option A: Install MongoDB locally
   - Option B: Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

3. **Configure environment variables**:

   Create `server/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/vb-trainer
   # Or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vb-trainer
   
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5001
   ```

   Create `.env` in root (optional, defaults work for local dev):
   ```env
   REACT_APP_API_URL=http://localhost:5001/api
   ```

4. **Start the application**:
```bash
npm run dev
```

This will start both the backend server (port 5001) and frontend (port 3000).

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod` or `brew services start mongodb-community`
- Check connection string in `server/.env`
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Change `PORT` in `server/.env` for backend
- Change port in `package.json` scripts for frontend (add `PORT=3001`)

### CORS Errors
- Ensure backend is running before frontend
- Check `REACT_APP_API_URL` matches backend URL

## Production Deployment

See README.md for deployment instructions.


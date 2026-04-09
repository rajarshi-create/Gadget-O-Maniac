# MongoDB Atlas Setup Guide

## 🌐 What is MongoDB Atlas?

MongoDB Atlas is a cloud-hosted MongoDB service that provides:
- **Cloud database** with automatic backups
- **Global access** from anywhere
- **Scalability** for growing applications
- **Security** with network whitelisting
- **Free tier** for development

## 🚀 Setup Steps

### 1. Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new organization (if required)

### 2. Create a Cluster
1. Click "Build a Database" or "Create Cluster"
2. Choose **M0 Sandbox** (free) or paid tier
3. Select cloud provider and region (closest to you)
4. Name your cluster (e.g., `gadget-maniacs-cluster`)

### 3. Create Database User
1. Go to **Database Access** under **Security**
2. Click "Add New Database User"
3. Enter username (e.g., `gadgetadmin`)
4. Enter strong password
5. Save user credentials

### 4. Network Access (IP Whitelist)
1. Go to **Network Access** under **Security**
2. Click "Add IP Address"
3. Choose **"Allow Access from Anywhere"** (for development)
4. OR add your specific IP address
5. Confirm and close

### 5. Get Connection String
1. Go to **Database** → **Connect**
2. Choose **"Drivers"**
3. Copy the connection string
4. It will look like:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
   ```

## 🔧 Configure Your Backend

### 1. Create .env file
```bash
cd backend
cp .env.example .env
```

### 2. Update .env with your Atlas credentials
```env
MONGODB_URI=mongodb+srv://gadgetadmin:YOUR_PASSWORD@gadget-maniacs-cluster.mongodb.net/gadget-o-maniacs?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**Replace:**
- `gadgetadmin` → your Atlas username
- `YOUR_PASSWORD` → your Atlas password
- `gadget-maniacs-cluster` → your cluster name

### 3. Install Dependencies and Seed
```bash
npm install
npm run seed
```

### 4. Start Server
```bash
npm run dev
```

## 🎯 Expected Output

```
✅ Connected to MongoDB successfully
🚀 GADGET-O-MANIACS 2K26 Backend Server running on port 5000
📡 API Base URL: http://localhost:5000
🗄️ MongoDB Connected
✅ Successfully seeded 9 events
```

## 🔍 Troubleshooting

### Connection Issues:
1. **Check credentials** in .env file
2. **Verify IP whitelist** in Atlas dashboard
3. **Ensure cluster is running** (check Atlas dashboard)
4. **Database name** should be `gadget-o-maniacs`

### Common Errors:
- **Authentication failed**: Wrong username/password
- **IP not whitelisted**: Add your IP to Network Access
- **Cluster not found**: Check cluster name in connection string
- **Database not found**: Create database with correct name

## 🌟 Benefits of Atlas

- **Automatic backups** and point-in-time recovery
- **Global CDN** for faster data access
- **Monitoring** and performance metrics
- **Security** with encryption at rest
- **Scalability** for production workloads

## 📞 Support

If you need help:
1. Check MongoDB Atlas documentation
2. Verify connection string format
3. Test with MongoDB Compass first
4. Check console logs for specific errors

Your GADGET-O-MANIACS backend will be production-ready with MongoDB Atlas!

# Troubleshooting MongoDB Connection Issues

## Current Error
```
Error: querySrv ENOTFOUND _mongodb._tcp.cluster0.ht0ec.mongodb.net
```

This error indicates that your system cannot resolve the MongoDB Atlas DNS. Here are the steps to fix it:

---

## Solution 1: Verify MongoDB Atlas Cluster Status

1. **Log into MongoDB Atlas**
   - Go to https://cloud.mongodb.com/
   - Log in with your credentials

2. **Check Cluster Status**
   - Go to "Database" section
   - Check if your cluster (Cluster0) is running
   - **If paused**: Click "Resume" to start it (free clusters pause after inactivity)
   - Wait 1-2 minutes for the cluster to fully start

3. **Verify Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Make sure it matches your `.env` file

---

## Solution 2: Update MongoDB Connection String

Your current connection string in `.env`:
```
MONGODB_URI=mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net
```

The code automatically appends `/e-commerce` to create the database, so your final connection will be:
```
mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net/e-commerce
```

**Try these fixes:**

### Option A: Add Database Name Explicitly
Update your `.env` file:
```env
MONGODB_URI=mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net/e-commerce?retryWrites=true&w=majority
```

### Option B: Verify Credentials
1. Go to MongoDB Atlas → Database Access
2. Verify username: `l215490` exists
3. If password was changed, update it in `.env`
4. Make sure user has proper permissions

---

## Solution 3: Check Network Access

1. **Go to Network Access in MongoDB Atlas**
   - Click "Network Access" in left sidebar
   - Check if your IP address is whitelisted
   - If not, click "Add IP Address"
   - Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Click "Confirm"
   - Wait 1-2 minutes for changes to propagate

---

## Solution 4: Test Connection Manually

### Using MongoDB Compass (Recommended)
1. Download MongoDB Compass: https://www.mongodb.com/products/compass
2. Use connection string: `mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net`
3. If connection works in Compass but not in Node.js, it's a code/configuration issue
4. If connection fails in Compass, it's a MongoDB Atlas/network issue

### Using Command Line
```bash
# Test MongoDB connection
mongosh "mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net"
```

---

## Solution 5: Check Internet Connection & DNS

The `ENOTFOUND` error can also indicate:
- **No internet connection**: Check your internet
- **DNS issues**: Try using a different DNS (8.8.8.8 or 1.1.1.1)
- **Firewall blocking**: Check if firewall is blocking MongoDB connections
- **VPN interference**: Try disconnecting VPN if using one

---

## Solution 6: Update Connection String Format

Try updating your `.env` with a more explicit connection string:

```env
MONGODB_URI=mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net/e-commerce?retryWrites=true&w=majority&appName=Cluster0
```

Or try without the database name (let the code add it):
```env
MONGODB_URI=mongodb+srv://l215490:JaZdCZWcNfWm2wHg@cluster0.ht0ec.mongodb.net
```

---

## Solution 7: Create New MongoDB Cluster (Last Resort)

If nothing works, create a fresh cluster:

1. **Delete old cluster** (if not needed)
2. **Create new cluster**:
   - Go to MongoDB Atlas
   - Click "Build a Database"
   - Choose FREE tier
   - Select region
   - Create cluster
3. **Create new database user**
4. **Configure network access**
5. **Get new connection string**
6. **Update `.env` file**

---

## Quick Fix Checklist

- [ ] MongoDB Atlas cluster is running (not paused)
- [ ] Database user exists and password is correct
- [ ] Network access allows your IP (or 0.0.0.0/0)
- [ ] Connection string is correct in `.env`
- [ ] Internet connection is working
- [ ] No VPN or firewall blocking connection
- [ ] Tried testing connection in MongoDB Compass

---

## Test After Fixing

After making changes, restart the backend:

```bash
# Stop current backend
pkill -f "node.*server.js"

# Start backend again
cd backend
npm start
```

You should see:
```
Server started on PORT : 4000
DB Connected
```

If you see "DB Connected", the MongoDB connection is working! ✅

---

## Still Having Issues?

If none of these solutions work:
1. Check MongoDB Atlas status page: https://status.mongodb.com/
2. Verify your MongoDB Atlas account is active
3. Check MongoDB Atlas logs for any errors
4. Try creating a completely new cluster and user
5. Contact MongoDB Atlas support


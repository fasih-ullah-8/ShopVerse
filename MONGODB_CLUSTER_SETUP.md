# Step-by-Step MongoDB Atlas Cluster Setup

Follow these steps to create and configure your MongoDB Atlas cluster:

---

## Step 1: Create Your Cluster

1. **Click "Create" or "Build a Database"**
   - You should see this button on your MongoDB Atlas dashboard

2. **Choose Deployment Type**
   - Select **"M0 FREE"** (Free Shared Cluster)
   - This is perfect for development and testing
   - Click "Create" or "Next"

3. **Choose Cloud Provider & Region**
   - **Cloud Provider**: Choose any (AWS, Google Cloud, or Azure)
   - **Region**: 
     - Choose a region closest to you for better performance
     - For example: If you're in the US, choose `us-east-1` or similar
     - If you're in Europe, choose a European region
   - Click "Create Cluster" or "Next"

4. **Wait for Cluster Creation**
   - This takes 1-3 minutes
   - You'll see "Creating..." status
   - Wait until it shows "Running" or "Active"

---

## Step 2: Create Database User

1. **Set Up Database Access**
   - After cluster is created, you'll see a popup asking to create a database user
   - If you don't see it, go to "Database Access" in the left sidebar

2. **Create Database User**
   - **Authentication Method**: Choose "Password"
   - **Username**: Enter a username (e.g., `shopverse_user` or `admin`)
   - **Password**: 
     - Click "Autogenerate Secure Password" OR create your own
     - **IMPORTANT**: Save this password! You'll need it for the connection string
     - Copy and save it somewhere safe
   - **Database User Privileges**: Select "Atlas admin" (or "Read and write to any database")
   - Click "Add User" or "Create Database User"

---

## Step 3: Configure Network Access

1. **Go to Network Access**
   - Click "Network Access" in the left sidebar
   - You should see a popup or button to add IP address

2. **Add IP Address**
   - Click "Add IP Address" button
   - For development, choose **"Allow Access from Anywhere"**
     - This adds `0.0.0.0/0` (allows all IPs)
     - **Note**: This is fine for development, but use specific IPs in production
   - Click "Confirm"
   - Wait 1-2 minutes for changes to take effect

---

## Step 4: Get Your Connection String

1. **Go Back to Database**
   - Click "Database" in the left sidebar
   - You should see your cluster listed

2. **Connect to Your Cluster**
   - Click the **"Connect"** button on your cluster

3. **Choose Connection Method**
   - Select **"Connect your application"** (not Compass or Shell)

4. **Copy Connection String**
   - You'll see a connection string that looks like:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - **IMPORTANT**: Replace `<username>` with your database username
   - **IMPORTANT**: Replace `<password>` with your database password
   - Example:
     ```
     mongodb+srv://shopverse_user:MyPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

5. **Copy the Full Connection String**
   - Make sure to replace `<username>` and `<password>` with your actual credentials
   - Copy the entire string

---

## Step 5: Update Your .env File

1. **Open the .env file**
   - Navigate to: `backend/.env`

2. **Update MONGODB_URI**
   - Find the line: `MONGODB_URI=...`
   - Replace it with your connection string
   - **Remove the query parameters** (`?retryWrites=true&w=majority`) - the code will add `/e-commerce` automatically
   - Your final line should look like:
     ```env
     MONGODB_URI=mongodb+srv://shopverse_user:MyPassword123@cluster0.xxxxx.mongodb.net
     ```
   - **Note**: Don't include `/e-commerce` - the code adds it automatically

3. **Save the file**

---

## Step 6: Test the Connection

1. **Restart Your Backend Server**
   ```bash
   # Stop current backend (if running)
   pkill -f "node.*server.js"
   
   # Navigate to backend directory
   cd backend
   
   # Start the server
   npm start
   ```

2. **Check for Success Messages**
   - You should see:
     ```
     Server started on PORT : 4000
     DB Connected  ← This means it's working!
     ```
   - If you see "DB Connected", you're all set! ✅

3. **If You See Errors**
   - Check that your cluster is running (not paused)
   - Verify username and password are correct
   - Make sure Network Access is configured
   - Wait 1-2 minutes after making changes (they take time to propagate)

---

## Quick Checklist

- [ ] Cluster created (M0 FREE tier)
- [ ] Cluster status shows "Running" or "Active"
- [ ] Database user created with username and password saved
- [ ] Network Access configured (Allow from anywhere or your IP)
- [ ] Connection string copied and updated in `.env` file
- [ ] Username and password replaced in connection string
- [ ] Backend server shows "DB Connected" message

---

## Example .env File

Your `backend/.env` file should look like this:

```env
PORT=4000

JWT_SECRET=shopverse
ADMIN_EMAIL=admin@shopverse.com
ADMIN_PASSWORD=shopverse21

MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net

CLOUDINARY_API_KEY=488521476397969
CLOUDINARY_SECRET_KEY=5FkiWbeCnrjelFnXOQt6y9kBlyo
CLOUDINARY_NAME=duqd52olw

STRIPE_SECRET_KEY=
RAZORPAY_KEY_SECRET=
RAZORPAY_KEY_ID=
```

**Replace**:
- `your_username` with your MongoDB database username
- `your_password` with your MongoDB database password
- `cluster0.xxxxx.mongodb.net` with your actual cluster address

---

## Common Mistakes to Avoid

❌ **Don't include** `/e-commerce` in the connection string (code adds it)  
❌ **Don't include** query parameters like `?retryWrites=true&w=majority`  
❌ **Don't forget** to replace `<username>` and `<password>` in connection string  
❌ **Don't use** spaces around the `=` sign in `.env` file  
❌ **Don't forget** to save the database user password  

✅ **Do** save your database password somewhere safe  
✅ **Do** wait 1-2 minutes after creating cluster/user/network settings  
✅ **Do** verify cluster is "Running" before testing connection  

---

## Need Help?

If you encounter any issues:
1. Make sure cluster status is "Running" (not "Paused")
2. Verify Network Access allows your IP
3. Double-check username and password in connection string
4. Check the TROUBLESHOOTING.md file for more solutions

Once you see "DB Connected" in your backend logs, you're ready to go! 🎉


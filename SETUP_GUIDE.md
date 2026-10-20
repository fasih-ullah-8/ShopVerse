# ShopVerse Project Setup Guide

This guide will help you set up all the required services and configurations to run the ShopVerse e-commerce project.

## 📋 Prerequisites

- Node.js installed (v18 or higher recommended)
- npm or yarn package manager
- MongoDB Atlas account (free tier available)
- Cloudinary account (free tier available)
- Optional: Stripe/Razorpay accounts for payment processing

---

## 🚀 Step-by-Step Setup Instructions

### Step 1: MongoDB Database Setup

1. **Create a MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a Cluster**
   - After logging in, click "Build a Database"
   - Choose the FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Enter a username and password (save these!)
   - Set privileges to "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your IP
   - Click "Confirm"

5. **Get Connection String**
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `<username>` with your database username
   - Example: `mongodb+srv://myuser:mypassword@cluster0.ht0ec.mongodb.net`

---

### Step 2: Cloudinary Setup (for Image Uploads)

1. **Create Cloudinary Account**
   - Go to https://cloudinary.com/users/register_free
   - Sign up for a free account

2. **Get API Credentials**
   - After logging in, go to your Dashboard
   - You'll see:
     - **Cloud name**: Found at the top of the dashboard
     - **API Key**: Found in the "Account Details" section
     - **API Secret**: Found in the "Account Details" section (click "Reveal")

---

### Step 3: Create Environment Variables File

1. **Navigate to the backend directory**
   ```bash
   cd backend
   ```

2. **Create a `.env` file**
   - Copy the `.env.example` file to `.env`
   - Or create a new file named `.env`

3. **Fill in your configuration values**
   - Open the `.env` file
   - Replace all placeholder values with your actual credentials

---

### Step 4: Environment Variables Configuration

Create a file named `.env` in the `backend` folder with the following content:

```env
# Server Configuration
PORT=4000

# MongoDB Database Connection
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.ht0ec.mongodb.net

# JWT Secret Key (generate a random string)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random_12345

# Admin Credentials (change these!)
ADMIN_EMAIL=admin@shopverse.com
ADMIN_PASSWORD=admin123456

# Cloudinary Configuration
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

# Stripe Payment Gateway (Optional)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here

# Razorpay Payment Gateway (Optional)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

#### Detailed Explanation of Each Variable:

- **PORT**: Server port (default: 4000)
- **MONGODB_URI**: Your MongoDB Atlas connection string
- **JWT_SECRET**: A random secret key for JWT token signing (use a long random string)
- **ADMIN_EMAIL**: Email for admin login
- **ADMIN_PASSWORD**: Password for admin login
- **CLOUDINARY_NAME**: Your Cloudinary cloud name
- **CLOUDINARY_API_KEY**: Your Cloudinary API key
- **CLOUDINARY_SECRET_KEY**: Your Cloudinary API secret
- **STRIPE_SECRET_KEY**: Stripe secret key (optional, only if using Stripe)
- **RAZORPAY_KEY_ID**: Razorpay key ID (optional, only if using Razorpay)
- **RAZORPAY_KEY_SECRET**: Razorpay key secret (optional, only if using Razorpay)

---

### Step 5: Generate JWT Secret (Optional but Recommended)

You can generate a secure random string for JWT_SECRET using:

**On macOS/Linux:**
```bash
openssl rand -base64 32
```

**Or use an online generator:**
- Visit https://randomkeygen.com/
- Use a "CodeIgniter Encryption Keys" or similar

---

### Step 6: Payment Gateway Setup (Optional)

#### For Stripe:
1. Go to https://dashboard.stripe.com/register
2. Create an account
3. Go to "Developers" → "API keys"
4. Copy your "Secret key" (starts with `sk_test_` for test mode)

#### For Razorpay:
1. Go to https://dashboard.razorpay.com/signup
2. Create an account
3. Go to "Settings" → "API Keys"
4. Generate test keys and copy the Key ID and Key Secret

**Note**: Payment gateways are optional. The app will work without them, but payment features won't function.

---

### Step 7: Install Dependencies

Make sure all dependencies are installed:

```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies
cd ../frontend
npm install

# Admin panel dependencies
cd ../admin
npm install
```

---

### Step 8: Start the Application

Open **three separate terminal windows/tabs**:

#### Terminal 1 - Backend Server:
```bash
cd backend
npm start
```
You should see: `Server started on PORT : 4000` and `DB Connected`

#### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173/`

#### Terminal 3 - Admin Panel:
```bash
cd admin
npm run dev
```
You should see: `Local: http://localhost:5174/`

---

## 🎯 Quick Start (After Setup)

Once everything is configured, you can run all services using:

```bash
# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm run dev

# Terminal 3
cd admin && npm run dev
```

---

## 🔍 Troubleshooting

### Backend won't start:
- Check that `.env` file exists in the `backend` folder
- Verify MongoDB connection string is correct
- Ensure MongoDB network access allows your IP
- Check that all environment variables are set

### Database connection error:
- Verify MongoDB Atlas cluster is running
- Check username/password in connection string
- Ensure network access is configured
- Try connecting from MongoDB Compass to test connection

### Image upload not working:
- Verify Cloudinary credentials are correct
- Check that CLOUDINARY_NAME, API_KEY, and SECRET_KEY are set

### Payment gateway errors:
- Payment gateways are optional - app works without them
- If using, verify API keys are correct
- Make sure you're using test keys (not production keys)

---

## 📝 Important Notes

1. **Never commit `.env` file to Git** - It contains sensitive information
2. **Change admin credentials** - Don't use default admin email/password in production
3. **Use strong JWT_SECRET** - Generate a random, long string
4. **Payment gateways are optional** - The app works with COD (Cash on Delivery) without payment gateways

---

## ✅ Verification Checklist

- [ ] MongoDB Atlas account created
- [ ] Database user created
- [ ] Network access configured
- [ ] MongoDB connection string obtained
- [ ] Cloudinary account created
- [ ] Cloudinary credentials obtained
- [ ] `.env` file created in `backend` folder
- [ ] All environment variables filled in
- [ ] JWT_SECRET generated
- [ ] Admin credentials set
- [ ] All dependencies installed
- [ ] Backend server starts successfully
- [ ] Frontend runs on http://localhost:5173
- [ ] Admin panel runs on http://localhost:5174

---

## 🎉 You're All Set!

Once all services are running:
- **Frontend**: http://localhost:5173
- **Admin Panel**: http://localhost:5174
- **Backend API**: http://localhost:4000

Happy coding! 🚀


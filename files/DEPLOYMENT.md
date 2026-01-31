# SRMAP Lost & Found - Complete Deployment Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Firebase Setup](#firebase-setup)
3. [Project Configuration](#project-configuration)
4. [Deployment](#deployment)
5. [Testing](#testing)
6. [Maintenance](#maintenance)

---

## Prerequisites

Before you begin, ensure you have:

- **Google Account** (for Firebase)
- **Text Editor** (VS Code, Sublime, etc.)
- **Web Browser** (Chrome, Firefox, Safari, etc.)
- **Basic knowledge** of HTML, CSS, JavaScript

---

## Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `srmap-lost-found`
4. Accept terms and click **"Continue"**
5. Disable Google Analytics (optional)
6. Click **"Create project"**
7. Wait for project creation (1-2 minutes)

### Step 2: Enable Authentication

1. In Firebase Console, click **"Authentication"** in left sidebar
2. Click **"Get started"**
3. Click on **"Email/Password"** under Sign-in method
4. Enable **"Email/Password"**
5. Leave "Email link" disabled
6. Click **"Save"**

### Step 3: Create Firestore Database

1. Click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Select **"Start in production mode"** (we'll add rules later)
4. Choose your location (asia-south1 for India)
5. Click **"Enable"**
6. Wait for database creation

### Step 4: Set Up Firebase Storage

1. Click **"Storage"** in left sidebar
2. Click **"Get started"**
3. Click **"Next"** on security rules
4. Choose same location as Firestore
5. Click **"Done"**

### Step 5: Get Firebase Configuration

1. Click on **gear icon** ⚙️ next to "Project Overview"
2. Click **"Project settings"**
3. Scroll down to **"Your apps"**
4. Click on **"Web"** icon (</>)
5. Register app name: `SRMAP Lost & Found`
6. Don't check "Firebase Hosting"
7. Click **"Register app"**
8. Copy the Firebase configuration object (looks like this):

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "srmap-lost-found.firebaseapp.com",
  projectId: "srmap-lost-found",
  storageBucket: "srmap-lost-found.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

9. Click **"Continue to console"**

---

## Project Configuration

### Step 1: Update Firebase Config

1. Open `frontend/app.js`
2. Find the `firebaseConfig` object (around line 30)
3. Replace it with YOUR configuration from Firebase Console
4. Save the file

**Before:**
```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    // ... other fields
};
```

**After (with your actual values):**
```javascript
const firebaseConfig = {
    apiKey: "AIzaSyAbc123...",
    authDomain: "srmap-lost-found.firebaseapp.com",
    projectId: "srmap-lost-found",
    storageBucket: "srmap-lost-found.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abc123def456"
};
```

### Step 2: Deploy Security Rules

1. In Firebase Console, go to **"Firestore Database"**
2. Click on **"Rules"** tab
3. Copy the entire content of `backend/firestore.rules`
4. Paste it into the Firebase Console rules editor
5. Click **"Publish"**

6. Go to **"Storage"**
7. Click on **"Rules"** tab
8. The storage rules are included in the same file - copy the storage section
9. Click **"Publish"**

### Step 3: Create Firestore Indexes

The app requires composite indexes for efficient queries. Firebase will prompt you to create these when you first use the app, but you can create them manually:

1. Go to **"Firestore Database"** → **"Indexes"** tab
2. Click **"Create Index"**
3. Create the following indexes:

**Index 1:**
- Collection ID: `posts`
- Fields to index:
  - `type`: Ascending
  - `createdAt`: Descending
- Query scope: Collection

**Index 2:**
- Collection ID: `posts`
- Fields to index:
  - `category`: Ascending
  - `createdAt`: Descending
- Query scope: Collection

**Index 3:**
- Collection ID: `posts`
- Fields to index:
  - `type`: Ascending
  - `category`: Ascending
  - `createdAt`: Descending
- Query scope: Collection

---

## Deployment

### Option 1: Firebase Hosting (Recommended)

#### Install Firebase CLI

1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Open terminal/command prompt
3. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

#### Deploy to Firebase Hosting

1. Navigate to your project folder:
```bash
cd path/to/college-lost-found
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase:
```bash
firebase init
```

4. Select options:
   - Choose: **Hosting**
   - Select your Firebase project
   - Public directory: `frontend`
   - Configure as single-page app: **No**
   - Set up automatic builds: **No**
   - Overwrite index.html: **No**

5. Deploy:
```bash
firebase deploy
```

6. Your app will be live at: `https://srmap-lost-found.web.app`

### Option 2: Any Static Web Host

You can deploy the `frontend` folder to any static hosting service:

- **Netlify**: Drag & drop the `frontend` folder
- **Vercel**: Import the frontend folder
- **GitHub Pages**: Push frontend folder to gh-pages branch
- **Your own server**: Upload files via FTP

**Important:** All files in the `frontend` folder must be accessible at the root URL.

---

## Testing

### Test Authentication

1. Open your deployed website
2. Click **"Sign Up"**
3. Try with a non-SRMAP email (e.g., `test@gmail.com`)
   - Should show error: "Only @srmap.edu.in emails are allowed"
4. Try with SRMAP email (e.g., `test@srmap.edu.in`)
   - Should create account successfully
5. Logout and login again
   - Should work smoothly

### Test Post Creation

1. Click **"Post Item"** button
2. Choose "Lost Item" or "Found Item"
3. Upload an image
4. Fill in all details:
   - Item name
   - Category
   - Description
   - Date and time
   - Location
5. Click **"Post Item"**
6. Post should appear in feed immediately

### Test Filtering

1. Create several posts with different types and categories
2. Click filter buttons (All Items, Lost, Found)
   - Feed should update accordingly
3. Select different categories from dropdown
   - Feed should filter by category

### Test Claiming

1. Create a "Lost" post with one account
2. Logout and create another account
3. Click "This is my item" on the lost post
4. Should show contact modal with email
5. Email link should work

### Test Theme Toggle

1. Click sun/moon icon in header
2. Theme should switch between light and dark
3. Reload page - theme should persist

---

## Maintenance

### Monitor Usage

1. Go to Firebase Console
2. Check **"Authentication"** for user count
3. Check **"Firestore Database"** for storage usage
4. Check **"Storage"** for file storage usage

### Backup Database

Firebase automatically backs up your data, but you can export manually:

1. Go to **"Firestore Database"**
2. Click **"Import/Export"**
3. Click **"Export"**
4. Choose export location (Cloud Storage bucket)

### Handle Spam/Fake Posts

Currently, there's a report button (UI ready) but no admin panel. To remove spam:

1. Go to **"Firestore Database"**
2. Find the `posts` collection
3. Locate spam post by ID
4. Click **"Delete"** (trash icon)

**Future Enhancement:** Create an admin panel to manage reports.

### Update Security Rules

If you need to modify access control:

1. Edit `backend/firestore.rules`
2. Go to Firebase Console → Firestore → Rules
3. Paste updated rules
4. Click **"Publish"**

---

## Troubleshooting

### "Permission denied" errors

**Solution:** Make sure you've deployed the security rules from `backend/firestore.rules`

### Images not uploading

**Solution:** 
- Check storage rules are deployed
- Verify file size < 10MB
- Ensure file is an image type

### Posts not showing in feed

**Solution:**
- Check Firestore indexes are created
- Verify rules allow read access
- Check browser console for errors

### Email validation not working

**Solution:**
- Verify the regex in `firestore.rules` matches your email domain
- Check that users are signing up with @srmap.edu.in emails

### Theme not persisting

**Solution:**
- Check if localStorage is enabled in browser
- Clear browser cache and reload

---

## Optional Enhancements

### 1. Email Notifications

Install Firebase Cloud Functions to send email notifications when items are claimed:

```bash
firebase init functions
```

Create a function to send emails using a service like SendGrid or Nodemailer.

### 2. Admin Dashboard

Create an admin panel at `/admin` route to:
- View all reports
- Delete spam posts
- View user statistics
- Monitor app usage

### 3. Search Functionality

Add a search bar to filter posts by keywords:
- Use Firestore's text search (limited)
- Or integrate Algolia for advanced search

### 4. PWA (Progressive Web App)

Make the app installable on mobile:
1. Add `manifest.json`
2. Add service worker for offline support
3. Add install prompt

### 5. Push Notifications

Notify users when their item is claimed using Firebase Cloud Messaging (FCM).

---

## Support

For issues or questions:
1. Check Firebase Console logs
2. Review browser console errors
3. Verify all configuration steps
4. Check Firebase documentation: [firebase.google.com/docs](https://firebase.google.com/docs)

---

## Security Checklist

- ✅ Email domain validation (@srmap.edu.in only)
- ✅ Firestore security rules deployed
- ✅ Storage security rules deployed
- ✅ File upload size limits (10MB)
- ✅ User data privacy (emails hidden until match)
- ✅ Spam reporting system (UI ready)

---

## License

This project is created for SRMAP College. Modify and use as needed for your institution.

---

**Congratulations! Your SRMAP Lost & Found system is now live! 🎉**

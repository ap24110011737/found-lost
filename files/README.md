# SRMAP College Lost & Found System 🎓

A modern, Instagram-inspired web application for managing lost and found items within SRMAP college campus. Students can post lost/found items, browse through a feed, and connect via email when matches are found.

![Project Status](https://img.shields.io/badge/status-production%20ready-green)
![Firebase](https://img.shields.io/badge/firebase-10.7.1-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

### 🔐 Authentication
- **Email-only login** with @srmap.edu.in restriction
- No phone number or OTP required
- Secure Firebase Authentication

### 📸 Post System
- Upload images for lost/found items
- Categorize items (ID cards, mobiles, wallets, keys, books, electronics, etc.)
- Add detailed descriptions with date, time, and location
- Instagram-style feed with modern UI

### 🔍 Discovery
- Vertical scrolling feed with card-based layout
- Filter by Lost/Found status
- Filter by category
- Recent-first sorting
- Smooth animations and transitions

### 🤝 Matching System
- "This is my item" claim button
- Reveal email addresses only after match
- Direct email contact integration
- Privacy-focused design

### 🎨 User Experience
- Light and dark mode support
- Responsive design for all devices
- Modern, minimalistic interface
- Smooth animations and transitions
- Instagram-inspired aesthetic

### 🛡️ Privacy & Safety
- Anonymous posting (emails hidden until match)
- Report button for spam/fake posts
- Secure Firestore rules
- File size limits and type validation

## 🏗️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **Vanilla JavaScript** - ES6+ modules
- **Google Fonts** - Syne & DM Sans typography

### Backend & Database
- **Firebase Authentication** - User management
- **Cloud Firestore** - NoSQL database
- **Firebase Storage** - Image hosting
- **Firebase Hosting** - Static site hosting

### Design
- **Instagram-inspired UI/UX**
- **Gradient effects and smooth animations**
- **Responsive grid layouts**
- **Custom SVG icons**

## 📁 Project Structure

```
college-lost-found/
├── frontend/
│   ├── index.html          # Main HTML file
│   ├── styles.css          # Complete styling
│   └── app.js              # JavaScript logic with Firebase
├── backend/
│   └── firestore.rules     # Security rules for Firestore & Storage
├── database/
│   └── schema.md           # Database schema documentation
└── docs/
    ├── DEPLOYMENT.md       # Complete deployment guide
    └── README.md           # This file
```

## 🚀 Quick Start

### 1. Prerequisites
- Google Account for Firebase
- Modern web browser
- Text editor (VS Code recommended)

### 2. Firebase Setup
1. Create a new Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password)
3. Create Firestore Database
4. Set up Firebase Storage
5. Get your Firebase configuration

### 3. Configuration
1. Open `frontend/app.js`
2. Replace the `firebaseConfig` object with your Firebase credentials:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### 4. Deploy Security Rules
1. Copy content from `backend/firestore.rules`
2. Paste into Firebase Console → Firestore → Rules
3. Publish the rules

### 5. Deploy the App

**Option A: Firebase Hosting (Recommended)**
```bash
npm install -g firebase-tools
firebase login
firebase init
firebase deploy
```

**Option B: Any Static Host**
- Upload the `frontend` folder to Netlify, Vercel, or GitHub Pages

## 📖 Detailed Documentation

- **[Deployment Guide](docs/DEPLOYMENT.md)** - Complete step-by-step deployment instructions
- **[Database Schema](database/schema.md)** - Firestore collections and structure
- **[Security Rules](backend/firestore.rules)** - Firebase security configuration

## 🎯 Usage

### For Students

1. **Sign Up**
   - Visit the website
   - Click "Sign Up"
   - Use your @srmap.edu.in email
   - Create a password

2. **Post Lost Item**
   - Click "Post Item" button
   - Select "Lost Item"
   - Upload a photo
   - Fill in details (name, category, description, date/time, location)
   - Submit

3. **Post Found Item**
   - Same process but select "Found Item"

4. **Find Your Item**
   - Browse the feed
   - Use filters (Lost/Found, Categories)
   - Click "This is my item" when you find a match
   - Email will be revealed for both parties

5. **Contact Owner**
   - Click the email link to send a message
   - Arrange item return via email

### For Admins

Currently, spam removal is manual through Firebase Console. Future updates will include an admin dashboard.

## 🔒 Security Features

- ✅ **Email Domain Validation** - Only @srmap.edu.in emails allowed
- ✅ **Firestore Security Rules** - Strict read/write permissions
- ✅ **File Upload Restrictions** - 10MB limit, images only
- ✅ **Privacy Protection** - Emails hidden until match confirmed
- ✅ **Spam Prevention** - Report system (UI ready)

## 🎨 Design Philosophy

This application follows an **Instagram-inspired aesthetic** with:
- Modern, gradient-based color scheme
- Card-based feed layout
- Smooth animations and micro-interactions
- Light and dark mode support
- Minimalistic, distraction-free interface
- Mobile-first responsive design

The design avoids generic "AI slop" aesthetics by using:
- Custom typography (Syne + DM Sans)
- Unique gradient combinations
- Thoughtful spacing and layout
- Context-specific visual elements

## 📊 Database Schema

### Collections

**users**
- User profile information
- Name, email, department
- Creation timestamp

**posts**
- Lost/found item details
- Images, descriptions, metadata
- Claim status and timestamps

**reports** (Optional)
- Spam/fake post reports
- Admin review system

See [database/schema.md](database/schema.md) for complete details.

## 🌟 Future Enhancements

- [ ] Admin dashboard for managing posts and reports
- [ ] Email notifications when items are claimed
- [ ] Advanced search functionality
- [ ] Progressive Web App (PWA) support
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Analytics dashboard
- [ ] Chat system (instead of email-only)

## 🐛 Troubleshooting

**Posts not loading?**
- Check Firestore indexes are created
- Verify security rules are deployed

**Can't upload images?**
- Check file size < 10MB
- Ensure file is an image type
- Verify Storage rules are deployed

**Authentication errors?**
- Verify email ends with @srmap.edu.in
- Check Firebase Authentication is enabled

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for more troubleshooting tips.

## 📝 License

This project is open source and available for educational purposes. Feel free to modify and use for your institution.

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For questions or issues:
- Check the [Deployment Guide](docs/DEPLOYMENT.md)
- Review Firebase Console logs
- Open an issue on GitHub

## 🙏 Acknowledgments

- **SRMAP College** for the inspiration
- **Firebase** for the backend infrastructure
- **Google Fonts** for typography
- **Instagram** for design inspiration

---

**Built with ❤️ for SRMAP College students**

Made by students, for students. Help keep our campus connected! 🎓✨

# Database Schema Documentation

## Collections

### 1. Users Collection
**Collection Name:** `users`

**Purpose:** Store user profile information for all registered students

**Fields:**
- `uid` (string, required): Firebase Authentication user ID
- `name` (string, required): Full name of the student
- `email` (string, required): College email address (@srmap.edu.in)
- `department` (string, optional): Department (CSE, ECE, etc.)
- `createdAt` (timestamp, required): Account creation timestamp

**Indexes:**
- `uid` (for quick user lookup)
- `email` (for user search)

**Example Document:**
```json
{
  "uid": "abc123xyz456",
  "name": "John Doe",
  "email": "john.doe@srmap.edu.in",
  "department": "CSE",
  "createdAt": "2026-01-31T10:30:00Z"
}
```

---

### 2. Posts Collection
**Collection Name:** `posts`

**Purpose:** Store all lost and found item posts

**Fields:**
- `userId` (string, required): ID of user who created the post
- `userEmail` (string, required): Email of user (for contact after match)
- `type` (string, required): Either "lost" or "found"
- `itemName` (string, required): Name/title of the item
- `category` (string, required): Category (id_card, mobile, wallet, keys, books, laptop, accessories, other)
- `description` (string, required): Detailed description of the item
- `date` (string, required): Date when item was lost/found (YYYY-MM-DD)
- `time` (string, required): Time when item was lost/found (HH:MM)
- `place` (string, required): Location where item was lost/found
- `imageUrl` (string, required): Firebase Storage URL of item image
- `createdAt` (timestamp, required): Post creation timestamp
- `claimedBy` (string, nullable): User ID of person who claimed the item (null if unclaimed)
- `claimedAt` (timestamp, nullable): Timestamp when item was claimed

**Indexes:**
- Composite index on `type` + `createdAt` (descending) for filtered feed
- Composite index on `category` + `createdAt` (descending) for category filtering
- `userId` (for user's posts)
- `claimedBy` (for matched items)

**Example Document:**
```json
{
  "userId": "abc123xyz456",
  "userEmail": "john.doe@srmap.edu.in",
  "type": "lost",
  "itemName": "Black Leather Wallet",
  "category": "wallet",
  "description": "Black leather wallet with ID card and some cash. Lost near library.",
  "date": "2026-01-30",
  "time": "14:30",
  "place": "Central Library, 2nd Floor",
  "imageUrl": "https://storage.googleapis.com/...",
  "createdAt": "2026-01-30T15:00:00Z",
  "claimedBy": null,
  "claimedAt": null
}
```

---

### 3. Reports Collection (Optional - for spam prevention)
**Collection Name:** `reports`

**Purpose:** Store reports of fake or spam posts

**Fields:**
- `postId` (string, required): ID of the reported post
- `reportedBy` (string, required): User ID who reported
- `reason` (string, required): Reason for report
- `createdAt` (timestamp, required): Report timestamp
- `status` (string, required): "pending", "reviewed", "dismissed"

**Example Document:**
```json
{
  "postId": "post123",
  "reportedBy": "user456",
  "reason": "This post appears to be spam",
  "createdAt": "2026-01-31T10:00:00Z",
  "status": "pending"
}
```

---

## Firestore Composite Indexes Required

The following composite indexes need to be created in Firebase Console:

1. **Posts by Type and Date:**
   - Collection: `posts`
   - Fields: `type` (Ascending), `createdAt` (Descending)

2. **Posts by Category and Date:**
   - Collection: `posts`
   - Fields: `category` (Ascending), `createdAt` (Descending)

3. **Posts by Type, Category, and Date:**
   - Collection: `posts`
   - Fields: `type` (Ascending), `category` (Ascending), `createdAt` (Descending)

---

## Storage Structure

### Firebase Storage Buckets

**Path:** `/posts/{timestamp}_{filename}`

**Purpose:** Store item images uploaded by users

**Access Control:**
- Only authenticated users with @srmap.edu.in emails can upload
- Maximum file size: 10MB
- Allowed types: image/* (jpg, png, webp, etc.)

**Example Path:**
```
/posts/1706702400000_wallet.jpg
/posts/1706702450000_phone.png
```

---

## Data Flow

### Creating a Post
1. User uploads image → Firebase Storage
2. Get download URL from Storage
3. Create document in `posts` collection with image URL and other details
4. Post appears in feed for all users

### Claiming an Item
1. User clicks "This is my item" button
2. Update post document: set `claimedBy` to current user's ID
3. Show contact modal with poster's email
4. Both users can now contact each other via email

### User Authentication
1. User signs up with @srmap.edu.in email
2. Create document in `users` collection
3. User can now create posts and claim items

---

## Query Examples

### Get all posts (recent first)
```javascript
const q = query(
  collection(db, 'posts'), 
  orderBy('createdAt', 'desc')
);
```

### Get lost items only
```javascript
const q = query(
  collection(db, 'posts'),
  where('type', '==', 'lost'),
  orderBy('createdAt', 'desc')
);
```

### Get posts by category
```javascript
const q = query(
  collection(db, 'posts'),
  where('category', '==', 'mobile'),
  orderBy('createdAt', 'desc')
);
```

### Get user's posts
```javascript
const q = query(
  collection(db, 'posts'),
  where('userId', '==', currentUserId)
);
```

### Get claimed items by user
```javascript
const q = query(
  collection(db, 'posts'),
  where('claimedBy', '==', currentUserId)
);
```

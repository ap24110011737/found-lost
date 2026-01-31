# 📸 Visual Guide - UI Screenshots & Descriptions

This guide provides detailed descriptions of every screen and component in the SRMAP Lost & Found system.

---

## 🔐 Authentication Screens

### Login Screen
**URL**: `/` (default landing page)

**Visual Description**:
- **Background**: Animated gradient (purple → violet → pink)
- **Card**: White/dark centered card with rounded corners
- **Logo**: 3D box icon with "SRMAP Lost & Found" text
- **Subtitle**: "Connect and recover your belongings"
- **Tabs**: Two buttons - "Login" (active) / "Sign Up"
- **Form Fields**:
  - Email input (placeholder: "yourname@srmap.edu.in")
  - Password input (hidden text)
- **Button**: Red gradient "Sign In" button
- **Note**: Small text - "Only @srmap.edu.in emails are allowed"

**User Flow**:
1. User enters @srmap.edu.in email
2. Enters password
3. Clicks "Sign In"
4. Redirected to main feed

---

### Sign Up Screen
**Same page, different tab**

**Visual Description**:
- Same gradient background and card
- **Form Fields**:
  - Full Name input
  - College Email input
  - Password input
  - Department input (optional)
- **Button**: Red gradient "Create Account" button
- **Note**: Same restriction message

**User Flow**:
1. User fills all fields
2. Clicks "Create Account"
3. Firebase creates account
4. Automatic login and redirect to feed

---

## 📱 Main Application

### Header (Fixed Top)
**Always visible on all pages**

**Visual Description**:
- **Background**: Frosted glass effect (semi-transparent)
- **Left Side**:
  - 3D box logo (red)
  - "Lost & Found" text (bold)
- **Right Side**:
  - Sun/Moon icon (theme toggle)
  - "+ Post Item" button (red gradient)
  - Profile icon button

**Interactions**:
- Theme toggle switches light/dark mode
- Post Item opens new post modal
- Profile opens profile modal

---

### Feed Page
**URL**: `/` (after login)

**Layout**:
```
┌─────────────────────────────────┐
│         Fixed Header            │
├─────────────────────────────────┤
│     Filters Bar                 │
│  [All][Lost][Found] [Category▼] │
├─────────────────────────────────┤
│                                 │
│    ┌─────────────────────┐    │
│    │   Post Card 1       │    │
│    │   (Lost Item)       │    │
│    └─────────────────────┘    │
│                                 │
│    ┌─────────────────────┐    │
│    │   Post Card 2       │    │
│    │   (Found Item)      │    │
│    └─────────────────────┘    │
│                                 │
│    ┌─────────────────────┐    │
│    │   Post Card 3       │    │
│    └─────────────────────┘    │
│                                 │
└─────────────────────────────────┘
```

**Filter Bar Components**:
1. **Type Filters** (pill-shaped buttons):
   - "All Items" (default active)
   - "Lost" (red when active)
   - "Found" (green when active)

2. **Category Dropdown**:
   - "All Categories" (default)
   - ID Card, Mobile, Wallet, Keys, Books, etc.

**Interactions**:
- Click filter → Feed updates instantly
- Select category → Combined filtering
- Infinite scroll → More posts load

---

### Post Card (Feed Item)
**Repeated element in feed**

**Visual Structure**:
```
┌────────────────────────────────┐
│ 👤 Anonymous    [LOST/FOUND]   │ ← Header
│    2 hours ago                  │
├────────────────────────────────┤
│                                 │
│     [Item Image 1:1 ratio]     │ ← Image
│                                 │
├────────────────────────────────┤
│ Black Leather Wallet            │ ← Title
│ Lost near library, contains...  │ ← Description
│                                 │
│ [Wallet]                        │ ← Category badge
│                                 │
│ 📍 Location: Library, 2nd Floor │ ← Details
│ 🕐 Date: Jan 30, 2026 14:30    │
│                                 │
│ [🤍 This is my item]  [⚠️]     │ ← Actions
└────────────────────────────────┘
```

**Color Coding**:
- **Lost Badge**: Red background, red text
- **Found Badge**: Green background, green text

**Card Components**:
1. **Header**:
   - Avatar (circular gradient icon)
   - "Anonymous" text
   - Time ago (e.g., "2 hours ago")
   - Badge (LOST or FOUND)

2. **Image**:
   - Full-width
   - Square aspect ratio
   - High-quality photo
   - Hover: slight zoom

3. **Content**:
   - Item name (large, bold)
   - Description (gray text, 2-3 lines)
   - Category badge (rounded, colored)
   - Location detail (with map pin icon)
   - Date/time detail (with clock icon)

4. **Actions**:
   - "This is my item" button (red gradient, wide)
   - Report button (small, icon only)

**States**:
- **Default**: Show claim button
- **Claimed by user**: Show "Claimed by you" (disabled)
- **User's own post**: No claim button
- **Hover**: Card lifts up with shadow

---

## 📝 New Post Modal

**Triggered by**: "Post Item" button in header

**Visual Description**:
```
┌─────────────────────────────────┐
│ Post an Item              ✕     │ ← Header
├─────────────────────────────────┤
│                                 │
│ [😔 Lost Item] [😊 Found Item] │ ← Type selector
│                                 │
│ ┌─────────────────────────┐   │
│ │   📷 Click to upload    │   │ ← Image upload
│ │      image              │   │
│ └─────────────────────────┘   │
│                                 │
│ Item Name: [_______________]    │ ← Form fields
│ Category:  [_______________▼]   │
│ Description:                    │
│ [_________________________]     │
│ [_________________________]     │
│                                 │
│ Date: [__________] Time: [____] │
│ Location: [___________________] │
│                                 │
│     [Post Item]                 │ ← Submit button
└─────────────────────────────────┘
```

**Components**:
1. **Type Selector**:
   - Two radio cards side-by-side
   - Lost (sad emoji icon)
   - Found (happy emoji icon)
   - Active card has red border

2. **Image Upload**:
   - Dashed border box
   - Camera icon
   - "Click to upload image" text
   - Shows preview after selection

3. **Form Fields**:
   - Item Name (text input)
   - Category (dropdown select)
   - Description (textarea, 3 rows)
   - Date (date picker)
   - Time (time picker)
   - Location (text input)

4. **Submit Button**:
   - Full-width
   - Red gradient
   - "Post Item" text

**User Flow**:
1. Select Lost or Found
2. Upload image
3. Fill all fields
4. Click "Post Item"
5. Modal closes
6. New post appears in feed

---

## 👤 Profile Modal

**Triggered by**: Profile icon in header

**Visual Description**:
```
┌─────────────────────────────────┐
│ Profile                    ✕    │ ← Header
├─────────────────────────────────┤
│                                 │
│         ┌─────┐                 │
│         │ 👤  │                 │ ← Avatar
│         └─────┘                 │
│                                 │
│      John Doe                   │ ← Name
│   john.doe@srmap.edu.in         │ ← Email
│          CSE                     │ ← Department
│                                 │
│  ┌──────────┐  ┌──────────┐   │
│  │    5     │  │    2     │   │ ← Stats
│  │  Posts   │  │ Matches  │   │
│  └──────────┘  └──────────┘   │
│                                 │
│     [Sign Out]                  │ ← Logout button
└─────────────────────────────────┘
```

**Components**:
1. **Profile Info**:
   - Large avatar (gradient circle)
   - Name (bold)
   - Email (gray)
   - Department (if available)

2. **Statistics**:
   - Two cards side-by-side
   - Large numbers (gradient text)
   - Labels below

3. **Logout Button**:
   - Full-width
   - Bordered (no fill)
   - Red on hover

---

## 📧 Contact Modal

**Triggered by**: Clicking "This is my item"

**Visual Description**:
```
┌─────────────────────────────────┐
│ Contact Details            ✕    │ ← Header
├─────────────────────────────────┤
│                                 │
│         ┌─────┐                 │
│         │ ✉️  │                 │ ← Email icon
│         └─────┘                 │
│                                 │
│  You can now contact the owner: │ ← Message
│                                 │
│  ┌─────────────────────────┐   │
│  │ owner@srmap.edu.in      │   │ ← Email display
│  └─────────────────────────┘   │
│                                 │
│     [Send Email]                │ ← Action button
└─────────────────────────────────┘
```

**Components**:
1. **Success Icon**:
   - Large circle with email icon
   - Green gradient background

2. **Message**:
   - Informative text
   - Gray color

3. **Email Display**:
   - Rounded box
   - Bold email text
   - Copy-able

4. **Send Email Button**:
   - Opens default mail client
   - Pre-filled subject line
   - Red gradient styling

---

## 🎨 Theme Modes

### Light Mode (Default)
**Color Palette**:
- Background: Off-white (#fafafa)
- Cards: Pure white (#ffffff)
- Text: Dark gray (#1a1a1a)
- Borders: Light gray (#e0e0e0)
- Accents: Red-pink gradient

**Visual Feel**:
- Clean and minimal
- High contrast
- Professional
- Easy on eyes in daylight

### Dark Mode
**Color Palette**:
- Background: Almost black (#0a0a0a)
- Cards: Dark gray (#1a1a1a)
- Text: Off-white (#f5f5f5)
- Borders: Medium gray (#333333)
- Accents: Same gradient (maintains brand)

**Visual Feel**:
- Modern and sleek
- Reduced eye strain
- Better for night use
- Maintains all contrast ratios

**Toggle Location**:
- Sun/moon icon in header
- Instant switch
- Persists across sessions

---

## 📱 Responsive Design

### Desktop (> 768px)
- Max content width: 680px centered
- Two-column filters
- Large post cards
- Spacious layout
- All features visible

### Tablet (768px - 480px)
- Full-width content
- Single-column filters
- Medium post cards
- Optimized touch targets

### Mobile (< 480px)
- Full-width everything
- Stacked filters
- Vertical post cards
- Large touch buttons
- Hidden "Post Item" text (icon only)
- Collapsible details

---

## ✨ Animations & Interactions

### Page Load
- Cards slide up + fade in
- Staggered animation (each card delays slightly)
- Smooth, natural feel

### Hover Effects
- **Post Cards**: Lift up 4px, add shadow
- **Buttons**: Lift up 2px, increase shadow
- **Icons**: Scale up 1.05x
- **Links**: Color change

### Transitions
- All: 0.3s ease
- Smooth color changes
- Smooth size changes
- No jarring jumps

### Modal Animations
- Overlay: Fade in
- Content: Slide up from bottom
- Close: Reverse animation

---

## 🎯 Empty States

### No Posts
**Visual**:
```
        ┌─────┐
        │  📭  │  (large icon, faded)
        └─────┘
   
    No items found
    
Be the first to post a 
  lost or found item!
```

### No Matches
When filters show no results:
```
        ┌─────┐
        │  🔍  │
        └─────┘
   
  No items match 
    your filters
    
  Try different filters
```

---

## 💡 UI Best Practices Used

1. **Consistency**: Same patterns throughout
2. **Clarity**: Clear labels and instructions
3. **Feedback**: Immediate visual responses
4. **Accessibility**: High contrast, readable fonts
5. **Simplicity**: No unnecessary elements
6. **Beauty**: Instagram-inspired modern design

---

This visual guide helps developers and designers understand the complete UI structure and behavior of the SRMAP Lost & Found system. Every screen prioritizes user experience while maintaining a cohesive, beautiful design.

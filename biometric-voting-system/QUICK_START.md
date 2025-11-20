# Quick Start Guide

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

---

## Using the Application

### 1️⃣ **Admin Login**
- Navigate to the login page
- Enter credentials:
  - **Username:** `admin`
  - **Password:** `admin123`
- Click "Login"

### 2️⃣ **Admin Dashboard**
Once logged in, you'll see:
- **Statistics Cards** showing voting progress
- **Voting Progress Bar** with real-time percentage
- **Vote Distribution Chart** 
- **Recent Activity Table** showing voter logs
- **Open Voter Terminal Button** to access the scanner

### 3️⃣ **Voter Fingerprint Scanner**
Click "Open Voter Terminal" from the admin dashboard

**Scanner Interface:**
1. Tap "Start Scan" to initiate fingerprint scanning
2. The scanner simulates reading a fingerprint (2-second delay)
3. Voter information appears:
   - Voter ID
   - Name
   - Voting Status (Voted/Not Voted)
4. **If voted:** See duplicate prevention alert
5. **If not voted:** Confirm vote button available

---

## Key Features Explained

### 🔐 Security
- Admin login required for access
- Duplicate vote prevention
- Voter eligibility verification

### 📊 Analytics
- Real-time voting statistics
- Progress tracking
- Activity logging
- Duplicate attempt detection

### 👤 Voter Experience
- Simple, intuitive scanner interface
- Clear status indicators
- Instant voter verification
- Mobile-friendly design

---

## Mock Data

### Sample Voters in Database
```
FP001 → V001234 - John Doe (Voted)
FP002 → V001235 - Jane Smith (Voted)
FP003 → V001236 - Michael Johnson (Not Voted)
FP004 → V001237 - Sarah Williams (Voted)
FP005 → V001238 - Robert Brown (Not Voted)
```

When you tap "Start Scan", the system randomly picks one of these voters.

---

## Customization

### Change Admin Password
Edit `src/App.js` line 13:
```javascript
if (credentials.username === 'admin' && credentials.password === 'YOUR_PASSWORD') {
```

### Add More Mock Voters
Edit `src/pages/VoterScanPage.js` line 15-20 in `mockVoterDatabase`

### Modify Colors
Edit CSS files:
- Primary color: `#667eea` 
- Secondary color: `#764ba2`
- Success color: `#10b981`

---

## Troubleshooting

**Port 3000 already in use?**
```bash
npm start -- --port 3001
```

**Styles not loading?**
```bash
npm cache clean --force
npm install
npm start
```

**Components not updating?**
Check browser console for errors (F12)

---

## Build for Production

```bash
npm run build
```

Creates optimized production build in `build/` folder.

---

## Project for Hackathon ✨

This is a **prototype demonstration** showing:
- ✅ Professional UI/UX
- ✅ Admin dashboard
- ✅ Voter verification system
- ✅ Duplicate vote prevention
- ✅ Responsive design
- ✅ Real-time statistics
- ✅ Clean code architecture

**Not included (as requested):**
- ❌ Backend API
- ❌ Database
- ❌ Real fingerprint hardware
- ❌ Authentication tokens

---

Need help? Check the README.md for more details!

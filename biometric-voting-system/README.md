# Biometric Fingerprint Voting System

A modern, interactive prototype for a biometric fingerprint-enabled voting system. This application prevents fake and multiple votes by scanning fingerprints and verifying voter eligibility.

## Features

### 🔐 Admin Login Page
- Secure admin authentication
- Demo credentials for easy testing
- Clean, professional UI
- Form validation

### 📊 Admin Dashboard
- Real-time voting statistics
- Voter registration count
- Votes casted count
- Remaining voters count
- Voting percentage progress
- Vote distribution visualization
- Recent voting activity log
- Duplicate voting attempt detection

### 📱 Voter Fingerprint Scanner
- Interactive fingerprint scanner interface
- Real-time scan simulation
- Voter identification display
- Voting eligibility check
- Duplicate vote prevention
- Vote confirmation interface
- Responsive design

## Tech Stack

- **React 18** - UI framework
- **React Router v6** - Navigation
- **CSS3** - Styling and animations
- **Modern JavaScript (ES6+)** - Logic

## Getting Started

### Installation

1. Navigate to the project directory:
```bash
cd biometric-voting-system
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Demo Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

## Project Structure

```
biometric-voting-system/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── LoginPage.css
│   │   ├── AdminDashboard.js
│   │   ├── AdminDashboard.css
│   │   ├── VoterScanPage.js
│   │   └── VoterScanPage.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Features Breakdown

### Login Page (`LoginPage.js`)
- Admin credential validation
- Error handling
- Loading state management
- Demo credentials display

### Admin Dashboard (`AdminDashboard.js`)
- Statistics cards showing:
  - Total registered voters
  - Votes casted
  - Remaining voters
  - Voting percentage
- Voting progress bar
- Pie chart visualization
- Recent activity table with voter logs
- Duplicate attempt detection
- Quick access to voter terminal

### Voter Scanner (`VoterScanPage.js`)
- Fingerprint scanning interface
- Mock voter database with sample voters
- Three states:
  1. Ready to scan
  2. Scanning animation
  3. Voter identified
- Voter information display:
  - Voter ID
  - Full name
  - Voting status
- Vote confirmation for eligible voters
- Duplicate voting prevention alert

## Future Enhancements

- Backend API integration
- Real fingerprint sensor integration (WebAuthn API)
- Database connectivity
- Email notifications for voters
- SMS verification
- QR code verification
- Multi-factor authentication
- Analytics and reporting
- Audit logs
- Voter enrollment system
- Vote tallying system

## Notes

This is a **prototype** for demonstration purposes. It does not include:
- Real fingerprint hardware integration
- Backend API
- Database
- Authentication tokens
- Security measures for production

For production use, please implement proper:
- Authentication and authorization
- Encryption
- Database security
- Regulatory compliance (GDPR, election laws)
- Fingerprint sensor integration

## License

MIT License - Feel free to use this project for your hackathon!

---

**Made for Hackathon** 🎉

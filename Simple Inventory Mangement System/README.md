# AssetTrack Pro - Inventory Management System

A modern, full-featured inventory management web application designed for organizations to track assets, manage user access, and streamline asset requests. Built with Firebase and vanilla JavaScript, this system provides role-based access control and real-time data synchronization.

## 🎯 Features

### Admin Features
- **Dashboard Analytics** - View inventory statistics, asset summaries, and system health metrics
- **Asset Management** - Add, edit, and delete assets with detailed tracking
- **User Management** - Create and manage staff accounts with secure access control
- **Request Management** - Approve or reject user asset requests and issue reports
- **Audit Logs** - Track all system activities and maintain compliance records
- **Data Export** - Download asset data in various formats for reporting
- **Asset Search & Filters** - Find assets by name, category, status, or condition
- **Issue Management** - Monitor and resolve reported asset issues

### User Features
- **Dashboard** - View personal asset assignments and quick stats
- **Asset Catalog** - Browse available assets and view detailed information
- **Request System** - Submit requests for new assets with approval workflow
- **Issue Reporting** - Report problems with assigned assets
- **Offline Support** - PWA capabilities for offline access to asset data
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **HTML5** | Semantic markup and page structure |
| **CSS3 / Tailwind CSS** | Responsive styling and modern UI components |
| **JavaScript (Vanilla)** | Frontend logic and interactivity |
| **Firebase** | Backend infrastructure (Authentication, Firestore, Storage) |
| **Firestore** | Real-time NoSQL database |
| **Firebase Auth** | User authentication and session management |
| **PWA/Service Workers** | Offline functionality and app-like experience |

## 📋 Project Structure

```
├── index.html                      # Login page
├── signup.html                     # User registration
├── reset-password.html             # Password recovery
├── dashboard.html                  # Main dashboard
├── admin-dashboard.html            # Admin analytics dashboard
├── admin-issues.html               # Admin issue management
├── admin-fix-issues.html           # Issue resolution interface
├── items.html                      # Asset inventory list
├── add-asset.html                  # Add new asset form
├── edit-asset.html                 # Edit asset details
├── user-view-assets.html           # User asset catalog
├── users-dashboard.html            # User dashboard
├── manage-users.html               # User account management
├── requests.html                   # Access request queue
├── request-item.html               # Submit asset request
├── report-issue.html               # Report asset issue
├── request-account.html            # Account request form
├── audit.html                      # Audit log viewer
├── low-stock.html                  # Low stock alerts
├── reports.html                    # Report generation
├── scanner.html                    # QR/Barcode scanner
├── maintenance.html                # Asset maintenance tracking
├── asset-status.html               # Asset status overview
├── condition.html                  # Asset condition management
├── changelog.html                  # System changelog
├── download-assets-data.html       # Data export interface
├── manifest.json                   # PWA manifest
├── firestore.rules                 # Firestore security rules
├── sw.js                           # Service worker
├── js/
│   ├── firebase.js                 # Firebase initialization
│   ├── firebase-auth.js            # Authentication functions
│   ├── app.js                      # Core application logic
│   ├── components.js               # Reusable UI components
│   └── user-dashboard.js           # User-specific dashboard logic
└── images/
    ├── icon-192.png                # PWA icon (192x192)
    ├── icon-512.png                # PWA icon (512x512)
    ├── hospital.jpg                # Hospital branding
    └── janyl.png                   # Additional branding
```

## 🔐 Security Features

### Authentication & Authorization
- **Email/Password Authentication** - Secure login via Firebase Auth
- **Role-Based Access Control** - Admin and User roles with permission boundaries
- **Company Access Code** - Secret code required for staff registration
- **Secure Password Reset** - Email-based password recovery

### Database Security
- **Firestore Security Rules** - Granular access control at the database level
  - Users can only access their own profiles
  - Admins can read and manage all data
  - Assets are readable by all authenticated users but writable only by admins
  - Requests are managed through approval workflows

### Data Protection
- **Offline Persistence** - Data cached locally for offline access
- **Session Management** - Automatic logout for inactive sessions
- **Activity Audit Log** - All system changes tracked for compliance

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- Firebase account with Firestore database configured
- Network connection for initial setup

### Installation

1. **Clone or Download** the project files to your local machine

2. **Configure Firebase** - Update `js/firebase.js` with your Firebase credentials:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     // ... other credentials
   };
   ```

3. **Set Company Code** - Update `COMPANY_CODE` in `js/app.js`:
   ```javascript
   const COMPANY_CODE = "YOUR_SECRET_CODE";
   ```

4. **Deploy Security Rules** - Deploy `firestore.rules` to your Firestore database

5. **Open in Browser** - Navigate to `index.html` in your web browser

### Initial Setup
1. Access the application and click "Register Staff"
2. Enter the company access code
3. Create the first admin account
4. Log in and navigate to "Manage Users" to create additional accounts

## � How to Use

### For Admin Users

1. **Login** - Navigate to `index.html` and enter your admin credentials
2. **Dashboard** - View system overview with asset statistics and pending requests
3. **Manage Assets**
   - Click "All Assets" to view inventory
   - Click "Add Asset" to create new inventory items
   - Edit existing assets by clicking the edit icon
   - Set asset status (Available, Assigned, Maintenance)
   - Track asset condition and location

4. **Manage Users**
   - Navigate to "Manage Users"
   - Create new staff accounts by entering email and password
   - Assign roles (Admin or User)
   - Deactivate or remove staff accounts

5. **Handle Requests**
   - Check "Access Requests" for pending user requests
   - Approve requests to assign assets to users
   - Reject requests with optional notes

6. **Monitor Issues**
   - Review "Requests & Issues" for reported problems
   - Assign resolution tasks
   - Track issue resolution status

7. **Audit & Reports**
   - Access audit logs to track all system activities
   - Export asset data for reporting and analysis

### For Regular Users

1. **Login** - Enter your email and password on the login page
2. **Dashboard** - View your assigned assets and quick statistics
3. **Browse Assets**
   - Navigate to "View Assets"
   - Search and filter available assets
   - View asset details and specifications

4. **Request Assets**
   - Click "Request Item"
   - Select desired asset from the catalog
   - Submit request with optional notes
   - Wait for admin approval

5. **Report Issues**
   - Click "Report Issue"
   - Select problematic asset
   - Describe the issue in detail
   - Submit for admin resolution

6. **View Account Settings**
   - Access your profile information
   - Change password securely
   - View your request history

## 🧪 Testing

### Test Account Credentials
You can use the following test account to explore the system:

**Email:** `testingaccount@gmail.com`  
**Password:** `test123`

This account has **User** privileges and can:
- Browse all available assets
- Submit asset requests
- Report asset issues
- View the user dashboard
- Access the asset catalog with search and filtering

### Testing Scenarios

**Scenario 1: Asset Request**
1. Login with test account
2. Navigate to "Request Item"
3. Select an available asset
4. Submit the request
5. Switch to admin account to approve/reject

**Scenario 2: Report Issue**
1. Login with test account
2. Click "Report Issue"
3. Select an asset
4. Describe the problem
5. Check admin panel for the reported issue

**Scenario 3: Asset Browsing**
1. Login with test account
2. Go to "View Assets"
3. Use filters by category, status, condition
4. View detailed asset information
5. Check assignment status

**Scenario 4: Offline Access**
1. Browse assets while online
2. Enable offline mode or disconnect internet
3. Assets remain accessible from cache
4. View previously loaded asset details

### Test Data

The system comes pre-populated with sample assets for testing including:
- Equipment items
- Furniture
- Tools and supplies
- Various asset statuses (Available, Assigned, Maintenance)

## �📊 Key Workflows

### Asset Request Workflow
```
User Request → Admin Queue → Admin Approval → Asset Assigned → Request Closed
```

### Asset Management Workflow
```
Add Asset → Set Details → Assign to User → Track Usage → Report Issues → Maintenance
```

### Issue Resolution Workflow
```
User Report → Admin Review → Assign Resolution → Mark Complete → Close Issue
```

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1920px+) - Full feature set with detailed views
- **Tablet** (768px-1024px) - Optimized navigation and compact layouts
- **Mobile** (320px-767px) - Touch-friendly interface with sidebar menu

## 🔄 PWA Features

- **Offline Access** - Browse assets and access previously loaded data without internet
- **Install as App** - Add to home screen on supported devices
- **Push Notifications** - Receive alerts for request approvals and issues
- **Automatic Updates** - Service worker handles background updates

## 💡 Key Technical Highlights

### Frontend Architecture
- **Component-Based UI** - Modular, reusable UI components
- **Event-Driven** - Real-time updates using Firestore listeners
- **State Management** - Client-side state syncing with Firestore
- **Error Handling** - Graceful error messages and user feedback

### Firebase Integration
- **Real-time Sync** - Data updates instantly across all users
- **Offline Persistence** - Automatic caching for offline access
- **Authentication** - Built-in user session management
- **Cloud Storage** - Asset images and documents storage

### Performance Optimizations
- **Lazy Loading** - Load data on-demand to reduce initial load time
- **Caching Strategy** - Service worker caches critical assets
- **Optimized Queries** - Firestore queries filtered server-side
- **Minimal Dependencies** - Vanilla JavaScript for fast loading

## 🧪 Testing

The application includes:
- **Input Validation** - Client-side validation for all forms
- **Permission Testing** - Admin and user role separation
- **Firebase Rules Testing** - Security rule enforcement
- **Offline Testing** - Service worker functionality verification

## 📝 Database Schema

### Users Collection
```json
{
  "uid": "user_id",
  "email": "user@example.com",
  "role": "admin|user",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Assets Collection
```json
{
  "id": "asset_id",
  "name": "Asset Name",
  "category": "Equipment|Furniture|Tools",
  "status": "Available|Assigned|Maintenance",
  "condition": "Good|Fair|Poor",
  "assignedTo": "user_id",
  "location": "Office Location",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Requests Collection
```json
{
  "id": "request_id",
  "userId": "user_id",
  "assetId": "asset_id",
  "status": "Pending|Approved|Rejected",
  "requestedAt": "2024-01-15T10:30:00Z",
  "approvedAt": "2024-01-15T11:00:00Z"
}
```

## 🤝 Contributing

This project was created for demonstration purposes. For modifications:

1. Follow the existing code structure and naming conventions
2. Test all changes thoroughly in the browser console
3. Verify Firestore security rules are not compromised
4. Document any new features or modifications

## 📄 License

This project is created for educational and interview demonstration purposes.

## 👨‍💼 Author

**Robert Janielle**  
*Full-Stack Developer*

## 📞 Support & Contact

For questions about the project or to discuss the implementation:
- Review the codebase comments for technical details
- Check the audit logs for system activity
- Refer to Firebase console for database insights

---

**Last Updated:** January 2025  
**Version:** 1.0.0  
**Status:** Production Ready

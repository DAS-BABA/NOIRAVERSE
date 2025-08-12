# NOIRA Firebase Admin Panel Setup

## 🔥 Firebase Configuration

### 1. Firebase Project Setup
- Project ID: `noira-f16a5`
- Authentication: Enabled
- Firestore Database: Enabled

### 2. Authentication Setup

#### Enable Authentication Methods:
1. **Email/Password**: Enable for admin login
2. **Google Sign-In**: Enable for admin login

#### Create Admin User:
```bash
# In Firebase Console > Authentication > Users
# Add user with email: admin@noira.com
# Set password: [your-secure-password]
```

#### Google Sign-In Setup:
1. Go to Firebase Console > Authentication > Sign-in method
2. Enable Google provider
3. Add authorized domains: `noira.netlify.app`

### 3. Firestore Database Setup

#### Collections Structure:
```
orders/
  ├── [orderId]/
  │   ├── orderId: string
  │   ├── product: string
  │   ├── orderDetails: string
  │   ├── imageUrl: string
  │   ├── totalPrice: number
  │   ├── customerPhone: string
  │   ├── customerEmail: string
  │   ├── status: string (pending/paid/cancelled)
  │   ├── createdAt: timestamp
  │   └── paymentGatewayOrderId: string
```

#### Security Rules:
Deploy the `firestore.rules` file to your Firebase project:

```bash
firebase deploy --only firestore:rules
```

### 4. Admin Panel Access

#### Admin Email Configuration:
Update the admin email in `index.html`:
```javascript
// Line ~650 in the auth state observer
if (user.email === 'admin@noira.com' || user.email === 'your-admin-email@gmail.com') {
  // Show admin panel
}
```

Replace `'your-admin-email@gmail.com'` with your actual admin email.

## 🛡️ Security Features

### Authentication:
- ✅ Email/Password login
- ✅ Google OAuth login
- ✅ Admin-only access to admin panel
- ✅ Secure logout functionality

### Admin Panel Features:
- ✅ View all orders in real-time
- ✅ Update order status (paid/pending/cancelled)
- ✅ Delete orders
- ✅ Customer details display
- ✅ Order history tracking

### Data Protection:
- ✅ Firestore security rules
- ✅ Admin-only access to sensitive data
- ✅ Customer data privacy protection

## 📱 Admin Panel Usage

### Login:
1. Click "Login" in navbar
2. Use admin credentials:
   - Email: `admin@noira.com`
   - Password: [your-password]
   - OR use Google Sign-In

### Order Management:
1. Click "Admin Panel" after login
2. View all orders in table format
3. Use action buttons:
   - ✅ Mark as Paid (green check)
   - ❌ Mark as Cancelled (red X)
   - 🗑️ Delete Order (trash icon)

### Order Information Displayed:
- Order ID
- Customer Phone & Email
- Product Type
- Order Details
- Total Amount
- Payment Status
- Order Date
- Action Buttons

## 🔧 Configuration

### Update Admin Email:
In `index.html`, find the auth state observer and update:
```javascript
if (user.email === 'admin@noira.com' || user.email === 'YOUR-ACTUAL-EMAIL@gmail.com') {
```

### Firebase Config:
The Firebase configuration is already set up in the code with your project details.

## 🚀 Deployment

### Netlify Deployment:
1. Push all files to your repository
2. Deploy to Netlify
3. Firebase will work automatically

### Firebase Rules Deployment:
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase (if not done)
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

## 📊 Order Flow

1. **Customer places order** → Payment gateway
2. **Payment successful** → Order saved to Firebase
3. **Admin receives notification** → WhatsApp + Admin Panel
4. **Admin manages order** → Update status, delete, etc.
5. **Order tracking** → Real-time updates in admin panel

## 🔐 Security Best Practices

1. **Strong Admin Password**: Use a secure password for admin@noira.com
2. **Regular Backups**: Export Firestore data regularly
3. **Monitor Access**: Check Firebase Console for suspicious activity
4. **Update Rules**: Regularly review and update security rules
5. **Limit Admin Access**: Only give admin access to trusted users

## 🆘 Troubleshooting

### Login Issues:
- Check Firebase Authentication settings
- Verify admin email in code
- Check browser console for errors

### Admin Panel Not Loading:
- Verify Firestore rules are deployed
- Check Firebase project configuration
- Ensure admin email matches exactly

### Orders Not Saving:
- Check Firestore permissions
- Verify Firebase config in product-detail.html
- Check browser console for errors

## 📞 Support

For issues with:
- **Firebase Setup**: Check Firebase Console
- **Authentication**: Verify email/password in Firebase Console
- **Admin Panel**: Check browser console for JavaScript errors
- **Order Management**: Verify Firestore rules deployment 
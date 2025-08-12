# NOIRA Order Tracking System

## Overview

The NOIRA Order Tracking System provides comprehensive order management and tracking capabilities for both customers and administrators. After a successful payment and WhatsApp redirection, orders are automatically created in the system with detailed status tracking.

## Features

### Customer Features
- **Order Creation**: Automatic order creation after successful payment
- **Order Tracking**: Real-time order status updates
- **Progress Visualization**: Visual progress indicators for each order stage
- **WhatsApp Integration**: Automatic WhatsApp notification with order details and tracking link
- **Public Order Tracking**: Track orders without logging in using order ID

### Admin Features
- **Order Management**: View and manage all orders
- **Status Updates**: Quick status updates for orders
- **Progress Tracking**: Monitor order progress through manufacturing and delivery
- **Real-time Updates**: Live order status updates
- **Quick Actions**: One-click status changes

## Order Status Flow

### 1. Payment & Order Creation
- Customer completes payment
- Order is automatically created with status: `pending_approval`
- Payment status: `paid`
- Delivery status: `pending`
- WhatsApp notification sent with order details and tracking link

### 2. Order Approval
- Admin reviews order
- Status changes to: `approved` or `rejected`
- If approved, order moves to manufacturing stage

### 3. Manufacturing
- Status: `approved`
- Delivery status: `manufacturing` → `manufactured`
- Admin can update progress at each stage

### 4. Delivery
- Delivery status: `dispatched` → `delivered`
- Order completion

## Order Status Types

### Main Status
- `pending_approval` - Order created, waiting for admin review
- `approved` - Order approved, ready for manufacturing
- `rejected` - Order rejected by admin

### Payment Status
- `paid` - Payment received
- `unpaid` - Payment pending

### Delivery Status
- `pending` - Waiting for approval
- `manufacturing` - Product being manufactured
- `manufactured` - Manufacturing completed
- `dispatched` - Product dispatched for delivery
- `delivered` - Product delivered successfully

## Files and Components

### Core Files
- `index.html` - Main page with order creation and admin panel
- `product-detail.html` - Product ordering and payment processing
- `order-tracking.html` - Public order tracking (no login required)
- `admin.html` - Admin panel for order management

### JavaScript Files
- `javascript/CreateOrderAPI.js` - Payment gateway integration
- `javascript/CheckOrderStatusSDK.js` - Order status checking
- `javascript/webhook.js` - Payment webhook handler

### Key Functions

#### Order Creation
```javascript
// After successful payment
await addDoc(collection(db, 'orders'), {
  orderId: orderData.orderId,
  product: orderData.product,
  orderDetails: orderData.orderDetails,
  imageUrl: orderData.imageUrl,
  totalPrice: orderData.totalPrice,
  customerPhone: customerPhone,
  customerEmail: customerEmail,
  status: 'pending_approval',
  paymentStatus: 'paid',
  deliveryStatus: 'pending',
  createdAt: serverTimestamp(),
  orderProgress: {
    payment: 'completed',
    approval: 'pending',
    manufacturing: 'pending',
    delivery: 'pending'
  }
});
```

#### Quick Status Update
```javascript
// Admin can quickly update order status
await quickStatusUpdate(orderId, 'approved', 'status');
await quickStatusUpdate(orderId, 'manufacturing', 'deliveryStatus');
```

#### Order Progress Tracking
```javascript
// Check order progress
function isStepCompleted(order, stepKey) {
  if (stepKey === 'payment') return order.paymentStatus === 'paid';
  if (stepKey === 'approval') return order.status === 'approved';
  if (stepKey === 'manufacturing') return ['manufacturing', 'manufactured', 'dispatched', 'delivered'].includes(order.deliveryStatus);
  if (stepKey === 'delivery') return order.deliveryStatus === 'delivered';
  return false;
}
```

## Usage Instructions

### For Customers

1. **Place Order**: Complete product selection and payment
2. **Track Order**: 
   - Use "Track Order" to check order status by Order ID
   - Use public tracking at `/order-tracking.html`
3. **Monitor Progress**: View real-time status updates and progress indicators

### For Administrators

1. **Access Admin Panel**: Login with admin credentials
2. **View Orders**: See all orders with current status
3. **Update Status**: Use quick action buttons or detailed modal
4. **Monitor Progress**: Track orders through manufacturing and delivery stages

### Quick Status Updates

Admin panel includes quick action buttons for common status changes:
- **Approve** - Mark order as approved
- **Reject** - Mark order as rejected
- **Start MFG** - Begin manufacturing
- **Dispatch** - Mark as dispatched

## WhatsApp Integration

After successful payment, customers receive a WhatsApp message containing:
- Order confirmation
- Order ID and details
- Direct link to order tracking
- Contact information for support

## Webhook Integration

The system includes webhook handling for payment confirmations:
- Automatically updates order status when payment is confirmed
- Updates Firebase database in real-time
- Maintains order history and audit trail

## Database Schema

### Orders Collection
```javascript
{
  orderId: "string",           // Unique order identifier
  product: "string",           // Product name
  orderDetails: "string",      // Order specifications
  imageUrl: "string",          // Product image
  totalPrice: "number",        // Order amount
  customerPhone: "string",     // Customer phone number
  customerEmail: "string",     // Customer email
  status: "string",            // Main order status
  paymentStatus: "string",     // Payment status
  deliveryStatus: "string",    // Delivery status
  createdAt: "timestamp",      // Order creation time
  orderProgress: {             // Progress tracking object
    payment: "string",
    approval: "string",
    manufacturing: "string",
    delivery: "string"
  }
}
```

## Security Features

- Firebase Authentication for admin access
- Secure order status updates
- Customer data protection
- Audit trail for all status changes

## Future Enhancements

- Email notifications for status updates
- SMS integration for order updates
- Advanced analytics and reporting
- Customer feedback system
- Integration with shipping providers

## Support

For technical support or questions about the order tracking system, contact:
- Email: support@noira.com
- WhatsApp: +91 9016144228

## Technical Requirements

- Firebase project with Firestore database
- Payment gateway integration (currently Vision2Submit)
- Web server with webhook support
- Modern web browser with JavaScript enabled

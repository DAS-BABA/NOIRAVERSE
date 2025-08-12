# NOIRA Payment Gateway Integration

This project integrates a payment gateway with the NOIRA product ordering system.

## Features

- ✅ Payment gateway integration with Vision2Submit
- ✅ Cloudinary image upload
- ✅ Dynamic product forms
- ✅ Payment status tracking
- ✅ Webhook handling
- ✅ WhatsApp notifications

## Setup Instructions

### 1. Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set the build settings:
   - Build command: `npm install` (if needed)
   - Publish directory: `.`
   - Functions directory: `netlify/functions`

### 2. Payment Gateway Configuration

The payment gateway is already configured with:
- **API Token**: `62727e89681f5b9f23758b798a04f088`
- **API Endpoint**: `https://vision2submit.com/api/create-order`
- **Status Check Endpoint**: `https://vision2submit.com/api/check-order-status`
- **Redirect URL**: `https://noira.netlify.app`
- **Webhook URL**: `https://noira.netlify.app/.netlify/functions/webhook`

### 3. Webhook URL for Payment Gateway

**Your webhook URL is**: `https://noira.netlify.app/.netlify/functions/webhook`

Configure this URL in your payment gateway dashboard to receive payment notifications.

### 4. How It Works

1. **Order Creation**: When a user submits an order:
   - Image is uploaded to Cloudinary
   - Payment order is created via API
   - User is redirected to payment gateway

2. **Payment Processing**: 
   - User completes payment on gateway
   - Gateway redirects back to your site
   - Payment status is checked and displayed

3. **Webhook Handling**:
   - Payment gateway sends webhook to your function
   - Function processes the payment result
   - WhatsApp notifications are sent (if configured)

### 5. File Structure

```
├── index.html                 # Main landing page
├── product-detail.html        # Product ordering page with payment
├── javascript/
│   ├── CreateOrderAPI.js      # Payment order creation
│   ├── CheckOrderStatusSDK.js # Payment status checking
│   └── webhook.js            # Legacy webhook (not used)
├── netlify/
│   └── functions/
│       └── webhook.js        # Netlify function for webhooks
├── package.json              # Dependencies
└── netlify.toml             # Netlify configuration
```

### 6. Testing

1. Deploy to Netlify
2. Test with a small amount (₹1)
3. Check webhook logs in Netlify dashboard
4. Verify WhatsApp notifications

### 7. Customization

- **WhatsApp Number**: Update in `product-detail.html` and `webhook.js`
- **Product Options**: Modify the `products` object in `product-detail.html`
- **Styling**: Update CSS in `product-detail.html`
- **Webhook Logic**: Modify `netlify/functions/webhook.js`

## Support

For issues or questions, contact the development team. 
const axios = require('axios');

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    // Parse the webhook data
    const webhookData = JSON.parse(event.body);
    
    console.log('Webhook received:', webhookData);

    const { status, order_id, remark1, remark2 } = webhookData;

    if (status === 'SUCCESS') {
      // Payment was successful
      console.log(`Payment successful for order: ${order_id}`);
      
      // Here you can add logic to:
      // 1. Send WhatsApp notification to customer
      // 2. Send WhatsApp notification to admin
      // 3. Store order details in database
      // 4. Send confirmation email
      
      // Example: Send WhatsApp notification to admin
      const whatsappNumber = '919016144228';
      const message = `🎉 *Payment Successful!*%0A%0AOrder ID: ${order_id}%0AStatus: ${status}%0AOrder Details: ${remark1}%0AImage: ${remark2}%0A%0A💰 Payment received successfully!`;
      
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
      
      // You can make an API call to send WhatsApp message here
      // For now, we'll just log it
      console.log('WhatsApp notification URL:', whatsappUrl);
      
      return {
        statusCode: 200,
        body: JSON.stringify({ 
          success: true, 
          message: 'Webhook processed successfully',
          order_id: order_id
        })
      };
    } else {
      // Payment failed
      console.log(`Payment failed for order: ${order_id}, status: ${status}`);
      
      return {
        statusCode: 200,
        body: JSON.stringify({ 
          success: false, 
          message: 'Payment failed',
          order_id: order_id,
          status: status
        })
      };
    }
  } catch (error) {
    console.error('Webhook processing error:', error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error.message
      })
    };
  }
}; 
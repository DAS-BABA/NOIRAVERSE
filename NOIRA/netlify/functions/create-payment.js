const axios = require('axios');

exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: {
        'Access-Control-Allow-Origin': 'https://noira.netlify.app',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  // Handle CORS preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': 'https://noira.netlify.app',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  try {
    // Parse the request body
    const requestData = JSON.parse(event.body);
    
    console.log('Payment request received:', requestData);

    const {
      customer_mobile,
      user_token,
      amount,
      order_id,
      redirect_url,
      remark1,
      remark2
    } = requestData;

    // Validate required fields
    if (!customer_mobile || !user_token || !amount || !order_id || !redirect_url) {
      return {
        statusCode: 400,
        headers: {
          'Access-Control-Allow-Origin': 'https://noira.netlify.app',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Allow-Methods': 'POST, OPTIONS'
        },
        body: JSON.stringify({ 
          error: 'Missing required fields',
          required: ['customer_mobile', 'user_token', 'amount', 'order_id', 'redirect_url']
        })
      };
    }

    // Prepare form data for payment gateway
    const formData = new URLSearchParams();
    formData.append('customer_mobile', customer_mobile);
    formData.append('user_token', user_token);
    formData.append('amount', amount);
    formData.append('order_id', order_id);
    formData.append('redirect_url', redirect_url);
    formData.append('remark1', remark1 || '');
    formData.append('remark2', remark2 || '');

    // Make request to payment gateway
    const paymentResponse = await axios.post('https://vision2submit.com/api/create-order', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      timeout: 15000
    });

    console.log('Payment gateway response:', paymentResponse.data);

    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': 'https://noira.netlify.app',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: JSON.stringify(paymentResponse.data)
    };

  } catch (error) {
    console.error('Payment processing error:', error.response?.data || error.message);
    
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': 'https://noira.netlify.app',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: JSON.stringify({ 
        error: 'Payment processing failed',
        message: error.response?.data?.message || error.message
      })
    };
  }
}; 
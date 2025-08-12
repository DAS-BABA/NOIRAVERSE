class CreateOrderAPI {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    async createOrder(customerMobile, userToken, amount, orderId, redirectUrl, remark1, remark2) {
        const payload = new URLSearchParams();
        payload.append('customer_mobile', customerMobile);
        payload.append('user_token', userToken);
        payload.append('amount', amount);
        payload.append('order_id', orderId);
        payload.append('redirect_url', redirectUrl);
        payload.append('remark1', remark1);
        payload.append('remark2', remark2);

        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: payload
            });

            const data = await response.json();

            if (response.ok && data.status === true) {
                return data;
            } else {
                throw new Error(data.message || 'Unknown error');
            }
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }
}

// Usage
const api = new CreateOrderAPI('https://vision2submit.com/api/create-order');
// api.createOrder('8145344963', '62727e89681f5b9f23758b798a04f088', '1', '8787772321800', 'https://noira.netlify.app', 'testremark', 'testremark2')
//     .then(order => console.log('Order created:', order))
//     .catch(error => console.error('Order creation failed:', error));

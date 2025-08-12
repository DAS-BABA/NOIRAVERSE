const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.post('/', async (req, res) => {
    const { status, order_id, remark1, remark2 } = req.body;

    console.log('Webhook received:', req.body);

    if (status === 'SUCCESS') {
        try {
            // Update order status in Firebase
            const { initializeApp } = require('firebase/app');
            const { getFirestore, doc, updateDoc, collection, query, where, getDocs } = require('firebase/firestore');
            
            // Initialize Firebase (you'll need to add your config)
            const firebaseConfig = {
                apiKey: "AIzaSyCcKv63vSgt2OQx60NQhsxRj843qXhu1rE",
                authDomain: "noira-f16a5.firebaseapp.com",
                projectId: "noira-f16a5",
                storageBucket: "noira-f16a5.firebasestorage.app",
                messagingSenderId: "17160414048",
                appId: "1:17160414048:web:c0a1d6d1a8f45ead67b405",
                measurementId: "G-J90VD9G3FG"
            };
            
            const app = initializeApp(firebaseConfig);
            const db = getFirestore(app);
            
            // Find order by orderId or paymentGatewayOrderId
            const ordersRef = collection(db, 'orders');
            const q = query(ordersRef, where('orderId', '==', order_id));
            const querySnapshot = await getDocs(q);
            
            if (!querySnapshot.empty) {
                const orderDoc = querySnapshot.docs[0];
                const orderRef = doc(db, 'orders', orderDoc.id);
                
                // Update order status
                await updateDoc(orderRef, {
                    paymentStatus: 'paid',
                    status: 'pending_approval',
                    paymentConfirmedAt: new Date(),
                    webhookData: req.body
                });
                
                console.log(`Order ${order_id} status updated to paid and pending approval`);
            } else {
                console.log(`Order ${order_id} not found in database`);
            }
            
            res.send('Webhook processed successfully - Order status updated');
        } catch (error) {
            console.error('Error processing webhook:', error);
            res.status(500).send('Error processing webhook');
        }
    } else {
        console.log(`Payment failed for order: ${order_id}, Status: ${status}`);
        res.status(400).send(`Invalid status: ${status}`);
    }
});

app.use((req, res) => {
    res.status(400).send('Invalid request method');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

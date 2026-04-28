require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('M-Pesa Integration Server is Live!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});



require('dotenv').config();
const express = require('express');
const app = express();

// Middleware to parse JSON (essential for Safaricom's POST requests)
app.use(express.json());

// 1. Test Route
app.get('/', (req, res) => {
    res.send('Daraja Backend is Operational 🚀');
});

// 2. Callback Route (Where Safaricom sends payment results)
app.post('/api/callback', (req, res) => {
    console.log('--- Callback Received From Safaricom ---');
    console.log(JSON.stringify(req.body, null, 2));
    res.status(200).json({ ResultCode: 0, ResultDesc: "Success" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});



// const generateTimestamp = () => {
//   const date = new Date();
//   return (
//     date.getFullYear() +
//     ("0" + (date.getMonth() + 1)).slice(-2) +
//     ("0" + date.getDate()).slice(-2) +
//     ("0" + date.getHours()).slice(-2) +
//     ("0" + date.getMinutes()).slice(-2) +
//     ("0" + date.getSeconds()).slice(-2)
//   );
// };

// app.post('/api/stkpush', async (req, res) => {
//     const { phone, amount } = req.body;
//     const result = await initiateSTKPush(phone, amount);
//     res.status(200).json(result);
// });

// {
//   "phone": "254722451897",
//   "amount": "1"
// }
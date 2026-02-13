const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb+srv://fatma:anruJLX2ktyYdcSi@cluster0.ny5atkq.mongodb.net/myStore?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(MONGO_URI)
.then(() => console.log("تم الاتصال بنجاح بقاعدة بيانات السحاب! ☁️✅"))
.catch(err => console.error("فيه مشكلة في الاتصال: ", err));

const orderSchema = new mongoose.Schema({
customerName: String,
phoneNumber: String,
productName: String,
price: Number,
address: String,
date: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

app.post('/api/orders', async (req, res) => {
try {
const newOrder = new Order(req.body);
await newOrder.save();
res.status(201).json({ message: "تم تسجيل طلبك بنجاح في قاعدة البيانات! 🛒✅" });
} catch (error) {
res.status(500).json({ message: "حصلت مشكلة في السيرفر." });
}
});

app.get('/', (req, res) => {
res.send("السيرفر شغال وجاهز لاستقبال الطلبات من فاطمة! 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
console.log("السيرفر شغال دلوقتي على بورت 5000");
});
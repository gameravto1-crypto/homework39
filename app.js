const express = require("express");
const app = express();

app.use(express.json());

let orders = [
    { id: 1, customer: "გიორგი", item: "ხაჭაპური", price: 15, status: "Completed" },
    { id: 2, customer: "ნინო", item: "პიცა მარგარიტა", price: 25, status: "Preparing" },
    { id: 3, customer: "დათო", item: "ცეზარი", price: 18, status: "Pending" }
];



app.get("/api/orders", (req, res) => {
    res.status(200).json(orders);
});



app.get("/api/orders/:id", (req, res) => {

    const id = Number(req.params.id);
    const order = orders.find(order => order.id === id);

    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    res.status(200).json(order);
});



app.get("/api/orders/status/:statusName", (req, res) => {

    const statusName = req.params.statusName;

    const result = orders.filter(order => order.status === statusName);

    res.status(200).json(result);
});



app.get("/api/revenue", (req, res) => {

    let totalRevenue = 0;

    orders.forEach(order => {
        if (order.status === "Completed") {
            totalRevenue += order.price;
        }
    });

    res.status(200).json({ totalRevenue: totalRevenue });
});



app.post("/api/orders", (req, res) => {

    const customer = req.body.customer;
    const item = req.body.item;
    const price = req.body.price;

    if (!customer || !item || !price) {
        return res.status(400).json({ error: "ყველა ველი სავალდებულოა" });
    }

    const newOrder = {
        id: orders.length + 1,
        customer: customer,
        item: item,
        price: price,
        status: "Pending"
    };

    orders.push(newOrder);

    res.status(201).json(newOrder);
});



app.put("/api/orders/:id", (req, res) => {

    const id = Number(req.params.id);

    const order = orders.find(order => order.id === id);

    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    if (req.body.customer) {
        order.customer = req.body.customer;
    }

    if (req.body.item) {
        order.item = req.body.item;
    }

    if (req.body.price) {
        order.price = req.body.price;
    }

    res.status(200).json(order);
});



app.patch("/api/orders/:id/status", (req, res) => {

    const id = Number(req.params.id);
    const status = req.body.status;

    if (!status) {
        return res.status(400).json({ error: "სტატუსის ველი სავალდებულოა" });
    }

    const order = orders.find(order => order.id === id);

    if (!order) {
        return res.status(404).json({ error: "Order not found" });
    }

    order.status = status;

    res.status(200).json(order);
});



app.delete("/api/orders/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = orders.findIndex(order => order.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Order not found" });
    }

    orders.splice(index, 1);

    res.status(200).json({ message: "Order deleted successfully" });
});


app.listen(4000, () => {
    console.log("Server running on port 4000");
});
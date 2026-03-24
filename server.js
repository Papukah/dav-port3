const express = require('express');
const app = express();
const PORT = 8080;

const products = [
    { id: 1, name: 'Samsung Galaxy', price: 900 },
    { id: 2, name: 'iPhone 15', price: 1200 },
    { id: 3, name: 'MacBook Pro', price: 2500 }
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);

    if (product) {
        res.json(product);
    } else {
        res.status(404).send('პროდუქტი ვერ მოიძებნა');
    }
});

app.listen(PORT, () => {
    console.log(`სერვერი მუშაობს პორტზე ${PORT}`);
});
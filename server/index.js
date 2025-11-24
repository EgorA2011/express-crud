const express = require('express');
const app = express();
const port = 3000;

// CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use(express.json());

let products = [
  { id: 1, name: 'Product A', price: 100 },
  { id: 2, name: 'Product B', price: 200 }
];
let nextId = 3;

// CREATE
app.post('/api/products', (req, res) => {
  const product = { id: nextId++, ...req.body };
  products.push(product);
  res.status(201).json(product);
});

// READ all
app.get('/api/products', (req, res) => {
  res.json(products);
});

// READ one
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  product ? res.json(product) : res.status(404).json({ error: 'Not found' });
});

// UPDATE
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  Object.assign(product, req.body);
  res.json(product);
});

// DELETE
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(p => p.id != req.params.id);
  res.json({ success: true });
});

app.listen(port, () => console.log(`Server running on http://localhost:3000`));

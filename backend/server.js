const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(bodyParser.json());

// Serve product images from frontend/public/images
app.use('/images', express.static(path.join(__dirname, '../frontend/public/images')));

// data files
const dataDir = path.join(__dirname, 'data');
const productsFile = path.join(dataDir, 'products.json');
const cartFile = path.join(dataDir, 'cart.json');

function readJSON(filePath, fallback) {
  try {
    const txt = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(txt);
  } catch {
    return fallback;
  }
}
function writeJSON(filePath, obj) {
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2), 'utf8');
}

// GET /api/products
app.get('/api/products', (req, res) => {
  const products = readJSON(productsFile, []);
  res.json(products);
});

// GET /api/cart
app.get('/api/cart', (req, res) => {
  const cart = readJSON(cartFile, { items: [] });
  const products = readJSON(productsFile, []);
  let total = 0;
  const itemsDetailed = cart.items.map(it => {
    const prod = products.find(p => p.id === it.productId) || {};
    const price = prod.price || it.price || 0;
    const itemTotal = price * it.qty;
    total += itemTotal;
    return {
      id: it.id,
      productId: it.productId,
      name: prod.name || it.name,
      price,
      qty: it.qty,
      itemTotal
    };
  });
  res.json({ items: itemsDetailed, total });
});

// POST /api/cart
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  const cart = readJSON(cartFile, { items: [] });
  const existing = cart.items.find(i => i.productId === productId);
  if (existing) {
    existing.qty = Math.max(1, existing.qty + (Number(qty) || 1));
  } else {
    cart.items.push({
      id: 'c' + Date.now(),
      productId,
      qty: Number(qty) || 1
    });
  }
  writeJSON(cartFile, cart);
  res.json(cart);
});

// PUT /api/cart/:id
app.put('/api/cart/:id', (req, res) => {
  const id = req.params.id;
  const { qty } = req.body;
  const cart = readJSON(cartFile, { items: [] });
  const it = cart.items.find(x => x.id === id);
  if (!it) return res.status(404).json({ error: 'Cart item not found' });
  it.qty = Math.max(1, Number(qty) || 1);
  writeJSON(cartFile, cart);
  res.json(cart);
});

// DELETE /api/cart/:id
app.delete('/api/cart/:id', (req, res) => {
  const id = req.params.id;
  const cart = readJSON(cartFile, { items: [] });
  cart.items = cart.items.filter(x => x.id !== id);
  writeJSON(cartFile, cart);
  res.json(cart);
});

// POST /api/checkout
app.post('/api/checkout', (req, res) => {
  const { cartItems, name, email } = req.body;
  const products = readJSON(productsFile, []);
  const cart = Array.isArray(cartItems)
    ? { items: cartItems }
    : readJSON(cartFile, { items: [] });
  let total = 0;
  const itemsDetailed = cart.items.map(it => {
    const prod = products.find(p => p.id === it.productId) || {};
    const price = prod.price || it.price || 0;
    const itemTotal = price * (it.qty || 1);
    total += itemTotal;
    return {
      productId: it.productId,
      name: prod.name || it.name,
      price,
      qty: it.qty || 1,
      itemTotal
    };
  });
  const receipt = {
    id: 'r' + Date.now(),
    name: name || 'Guest',
    email: email || '',
    items: itemsDetailed,
    total,
    timestamp: new Date().toISOString()
  };
  writeJSON(cartFile, { items: [] });
  res.json({ receipt });
});

app.listen(PORT, () => console.log('✅ Backend listening on port', PORT));

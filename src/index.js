const express = require('express');
const mockedProducts = require('./mockedProducts');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());

// In-memory products storage initialized with mocked products
app.locals.products = [...mockedProducts];
app.locals.nextProductId = app.locals.products.length + 1;

app.get('/', (req, res) => {
  res.json({ message: 'API is running successfully' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/products', (req, res) => {
  res.json(app.locals.products);
});

app.post('/products', (req, res) => {
  const { name, price } = req.body;

  const isValidName = typeof name === 'string' && name.trim().length > 0;
  const isValidPrice = typeof price === 'number' && Number.isFinite(price);

  if (!isValidName || !isValidPrice) {
    return res.status(400).json({
      error: 'Invalid product data. Name must be a non-empty string and price must be a number.'
    });
  }

  const product = {
    id: app.locals.nextProductId++,
    name: name.trim(),
    price
  };

  app.locals.products.push(product);

  res.status(201).json(product);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
  });
}

module.exports = app;
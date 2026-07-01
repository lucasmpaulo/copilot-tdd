const request = require('supertest');
const app = require('../src/index');
const mockedProducts = require('../src/mockedProducts');

describe('API Endpoints', () => {
  describe('GET /', () => {
    test('should return welcome message with endpoints info', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toEqual({
        message: 'API is running successfully'
      });
    });
  });

  describe('GET /health', () => {
    test('should return status ok', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toEqual({
        status: 'ok'
      });
    });
  });

  describe('GET /products', () => {
    beforeEach(() => {
      app.locals.products = [...mockedProducts];
      app.locals.nextProductId = app.locals.products.length + 1;
    });

    test('should return the default mocked product list', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(response.body).toEqual(mockedProducts);
    });

    test('should return an empty list when no products exist', async () => {
      app.locals.products = [];
      app.locals.nextProductId = 1;

      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(response.body).toEqual([]);
    });
  });

  describe('POST /products', () => {
    beforeEach(() => {
      app.locals.products = [];
      app.locals.nextProductId = 1;
    });

    test('should create a new product and return it with an id', async () => {
      const newProduct = { name: 'Camiseta', price: 79.9 };

      const response = await request(app)
        .post('/products')
        .send(newProduct)
        .expect(201);

      expect(response.body).toEqual({
        id: 1,
        name: 'Camiseta',
        price: 79.9
      });
    });

    test('should return 400 when product data is invalid', async () => {
      const response = await request(app)
        .post('/products')
        .send({ name: '', price: 'invalid' })
        .expect(400);

      expect(response.body).toEqual({
        error: 'Invalid product data. Name must be a non-empty string and price must be a number.'
      });
    });
  });
});
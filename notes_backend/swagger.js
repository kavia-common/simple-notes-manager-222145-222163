const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Simple Notes Manager API',
      version: '1.0.0',
      description: 'REST API for managing notes with full CRUD operations.',
    },
    tags: [
      { name: 'Health', description: 'Service health checks' },
      { name: 'Notes', description: 'CRUD operations for notes' },
    ],
  },
  apis: ['./src/routes/*.js'], // Path to the API docs
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;

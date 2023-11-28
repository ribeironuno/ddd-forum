import fs from 'fs';
import path from 'path';
import swaggerJson from 'swagger-jsdoc';

export const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ODSOFT - DDD Forum',
            version: '1.0.0',
            description: 'This is the API documentation about the project',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                BasicMessageResponse: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                            description: 'The message of the occurred'
                        }
                    }
                }
            }
        },
        servers: [
            {
                url: 'http://localhost:5001',
                description: 'Main Server',
            },
        ],
        security: [
            {
                bearerAuth: [], // Matches the security scheme name defined above
            },
        ],
    },
    basePath: '/api/v1',
    apis: [
        './src/**/**.ts',
        './src/modules/users/**/**.ts',
        './src/modules/users/infra/http/routes/index.ts',
    ],
};

const swaggerSpecs = swaggerJson(swaggerOptions);

const swaggerDirectory = './swagger_docs/';

// check if the directory exists, and create it if not
if (!fs.existsSync(swaggerDirectory)) {
    fs.mkdirSync(swaggerDirectory, {recursive: true});
}

// Specify the file path
const swaggerJsonPath = path.join(swaggerDirectory, 'swagger-output.json');

// Save Swagger JSON to a file
fs.writeFileSync(swaggerJsonPath, JSON.stringify(swaggerSpecs, null, 2));

console.log(`Swagger JSON has been generated and saved to ${swaggerJsonPath}`);
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerJson from "swagger-jsdoc";
import fs from "fs";
import path from "path";

export const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ODSOFT - DDD Forum',
            version: '1.0.0',
            description: 'This is the API documentation',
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
        security: [
            {
                bearerAuth: [], // Matches the security scheme name defined above
            },
        ],
    },
    basePath: '/api/v1',
    apis: [
        './src/**/**.ts',
        './src/modules/users/infra/http/routes/index.ts',
    ],
};

//scrip section

const swaggerSpecs = swaggerJson(swaggerOptions);
const swaggerDirectory = './swagger_docs/';

//check if the directory exists, and create it if not
if (!fs.existsSync(swaggerDirectory)) {
    fs.mkdirSync(swaggerDirectory, {recursive: true});
}

//specify the file path
const swaggerJsonPath = path.join(swaggerDirectory, 'swagger-output.json');

//save Swagger JSON to a file
fs.writeFileSync(swaggerJsonPath, JSON.stringify(swaggerSpecs, null, 2));

console.log(`Swagger JSON has been generated and saved to ${swaggerJsonPath}`);

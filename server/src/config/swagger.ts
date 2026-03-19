import swaggerJSDoc from 'swagger-jsdoc';
import { SwaggerUiOptions } from 'swagger-ui-express';

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: '3.1.1',
        tags: [
            {
                name: 'Products',
                description: 'API operations related to products'
            }
        ],
        /* components: {
            schemas: {
                Product: {
                    type: Object,
                    properties: {
                        id: {
                            type: 'integer',
                            description: 'The product ID',
                            example: 1,
                        },
                        name: {
                            type: 'string',
                            decription: 'The product name',
                            example: 'Monitor de 32 pulgadas',
                        },
                        price: {
                            type: 'number',
                            descripcion: 'The product price',
                            example: 350,
                        },
                        availability: {
                            type: 'boolean',
                            descripcion: 'The product availability',
                            example: true,
                        },
                    },
                },
            },
        }, */
        info: {
            title: 'REST API Node.js / Express / Typescript',
            version: '1.0.0',
            description: 'API Docs for products'
        }
    },
    apis: ['./src/router.ts']
}

const swaggerSPec = swaggerJSDoc(options)

const swaggerUiOptions: SwaggerUiOptions = {
    customCss: `
        .swagger-ui .topbar {
            background-color: green !important;
        }
    `,
    customSiteTitle: 'Documentacion REST API Express / TypeScript'
}

export default swaggerSPec
export {
    swaggerUiOptions
}
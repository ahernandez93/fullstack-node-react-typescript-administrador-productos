import express from "express";
import colors from "colors";
import cors, { CorsOptions } from 'cors'
import morgan from "morgan";
import swaggerUi from 'swagger-ui-express';
import swaggerSPec, { swaggerUiOptions } from "./config/swagger";
import router from "./router";
import db from "./config/db";

export async function connectDB() {
    try {
        await db.authenticate();
        db.sync();
        // console.log(colors.blue.bold("Database connected successfully"));
    } catch (error) {
        console.log(colors.red.bold("Error connecting to the database:"), error);
    }
}

connectDB();

//Instancia de express
const server = express();

// Permitir conexiones
const corsOptions: CorsOptions = {
    origin: function (origin, callback) {
        if (origin === process.env.FRONTEND_URL) {
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}

server.use(cors(corsOptions));

//Leer datos de formularios
server.use(express.json());

server.use(morgan('dev'))

server.use('/api/products', router);

//Docs
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSPec, swaggerUiOptions))

export default server;


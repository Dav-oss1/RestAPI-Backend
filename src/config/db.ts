import { Sequelize } from "sequelize-typescript";
import colors from 'colors'
import dotenv from 'dotenv'
dotenv.config()

// DATABASE_URL=postgresql://rest_api_4f7f_user:73sG36EESpErG6Rur9jF8p9lKvpZPzyM@dpg-d3l7vtali9vc73emao30-a.oregon-postgres.render.com/rest_api_4f7f?ssl=true

export const db = new Sequelize(process.env.DATABASE_URL!,
    {
        models: [__dirname + '/../models/**/*'],
        logging: false
    }
)

//Conectar a base de Datos

export async function connectDB() {

    try {
        await db.authenticate()
        db.sync()
        console.log(colors.blue.bold('Conexion exitosa'))

    } catch (error) {
        console.log(error)
        console.log(colors.red.bold('Hubo un error al conectar a BD'))
    }
}


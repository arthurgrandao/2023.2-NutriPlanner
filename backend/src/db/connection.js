import moongoose from 'mongoose';

const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;

const MONGODB_URI = process.env.NODE_ENV === 'development'
    ? 'mongodb://mongodb:27017/NutriPlanner'
    : `mongodb+srv://${DB_USER}:${DB_PASSWORD}@nutriplanner.uja7pbr.mongodb.net/NutriPlanner?retryWrites=true&w=majority`;

const connect = () => {
    moongoose.connect(MONGODB_URI)

    const connection = moongoose.connection;
    
    connection.on("error", () => {
        console.error('Erro ao conectar ao MongoDB')
    })

    connection.on("open", ()=> {
        console.log("Conectado ao MongoDB com sucesso!")
    })
}

connect();
export default moongoose;
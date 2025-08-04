import { MongoClient } from 'mongodb'
import { config } from 'dotenv';

config();

const BD_URI = process.env.BD_URI;
const cliente = new MongoClient(BD_URI);
const bd = cliente.db(process.env.NOMBRE_BD);

export default bd;
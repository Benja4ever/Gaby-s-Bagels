/* config -> archivos de configuración
   Conexión a la base de datos
*/
const mongoose = require('mongoose');
const dotenv = require('dotenv');

//Asegura que se lean las variables de entorno desde .env
dotenv.config();

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      throw new Error("❌ MONGO_URI no está definido en el archivo .env");
    }

    const conn = await mongoose.connect(uri, {
      //useNewUrlParser: true,
      //useUnifiedTopology: true,
      //Opcional para manejar índices si es necesario
      //useCreateIndex: true,
    });

    console.log(`✅ Conectado a MongoDB en: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err.message);
    process.exit(1); //Finaliza el proceso si hay error
  }
};

module.exports = connectDB;

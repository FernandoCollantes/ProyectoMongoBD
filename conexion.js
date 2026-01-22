const mongoose = require("mongoose");

const URI =
  "mongodb+srv://fernandocollante:<db_password>@fernandocollantes.krdyxo6.mongodb.net/?appName=fernandocollantes";

const conectarBD = async () => {
  try {
    await mongoose.connect(URI);
    console.log("¡Conexión exitosa a la nube de MongoDB!");
  } catch (error) {
    console.error("Error al conectar:", error.message);
    process.exit(1); // Cerramos el proceso si falla
  }
};

conectarBD();

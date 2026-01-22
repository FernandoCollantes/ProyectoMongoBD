const mongoose = require('mongoose');


// 1. Configuración de la conexión (Usa tu cadena de Atlas aquí)
const URI = "mongodb+srv://willman_db_user:uKoC7mm6Xz7oly@cluster0.ymuwdts.mongodb.net/?appName=Cluster0";


// 2. Definición del Esquema
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    categoria: String,
    stock: { type: Number, default: 0 },
    disponible: { type: Boolean, default: true }
});


// 3. Creación del Modelo
const Producto = mongoose.model('Producto', productoSchema);
// 4. Función para conectar y guardar
async function crearProducto() {
    try {
        await mongoose.connect(URI);
        console.log("Conectado a la nube...");


        const nuevoProducto = new Producto({
            nombre: "Ratón Gaming RGB",
            precio: 45.99,
            categoria: "Periféricos",
            stock: 15
        });


        const resultado = await nuevoProducto.save();
        console.log("Producto guardado con éxito:", resultado);


    } catch (error) {
        console.error("Error en la operación:", error);
    } finally {
        mongoose.disconnect(); // Siempre cerramos la conexión al terminar
    }
}


crearProducto();

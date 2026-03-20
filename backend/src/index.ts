import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import productoRoutes from './routes/producto.routes';

// leo el .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI as string;

// habilito cors y json
app.use(cors());
app.use(express.json());

// rutas de productos
app.use('/api/productos', productoRoutes);

// conexión a mongo
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('Conectado a MongoDB Atlas');
    // arranco el servidor
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error conectando a MongoDB:', err);
    process.exit(1);
  });

import { Schema, model, Document } from 'mongoose';

// modelo de producto
export interface IProducto extends Document {
  nombre: string;
  precio: number;
  cantidad: number;
  categoria: string;
}

// campos del producto con validaciones básicas
const ProductoSchema = new Schema<IProducto>(
  {
    nombre:    { type: String, required: true, trim: true },
    precio:    { type: Number, required: true, min: 0 },
    cantidad:  { type: Number, required: true, min: 0 },
    categoria: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default model<IProducto>('Producto', ProductoSchema);

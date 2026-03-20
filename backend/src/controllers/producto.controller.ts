import { Request, Response } from 'express';
import Producto from '../models/producto.model';

// traigo todos los productos
export const getProductos = async (_req: Request, res: Response): Promise<void> => {
  try {
    const productos = await Producto.find().sort({ createdAt: -1 });
    res.json(productos);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener productos', error: err });
  }
};

// busco un producto por id
export const getProductoById = async (req: Request, res: Response): Promise<void> => {
  try {
    const producto = await Producto.findById(req.params.id);
    // si no existe retorno 404
    if (!producto) {
      res.status(404).json({ message: 'Producto no encontrado' });
      return;
    }
    res.json(producto);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener el producto', error: err });
  }
};

// creo un producto nuevo
export const createProducto = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, precio, cantidad, categoria } = req.body;
    const producto = new Producto({ nombre, precio, cantidad, categoria });
    // aquí guardo el producto nuevo
    const saved = await producto.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: 'Error al crear el producto', error: err });
  }
};

// actualizo el producto
export const updateProducto = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, precio, cantidad, categoria } = req.body;
    const updated = await Producto.findByIdAndUpdate(
      req.params.id,
      { nombre, precio, cantidad, categoria },
      { new: true, runValidators: true }
    );
    // si no existe retorno 404
    if (!updated) {
      res.status(404).json({ message: 'Producto no encontrado' });
      return;
    }
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: 'Error al actualizar el producto', error: err });
  }
};

// elimino el producto
export const deleteProducto = async (req: Request, res: Response): Promise<void> => {
  try {
    const deleted = await Producto.findByIdAndDelete(req.params.id);
    // si no existe retorno 404
    if (!deleted) {
      res.status(404).json({ message: 'Producto no encontrado' });
      return;
    }
    res.json({ message: 'Producto eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar el producto', error: err });
  }
};

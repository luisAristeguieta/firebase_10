import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase/config";
import type { ProductoInput } from "../types/producto";

const COLLECTION_NAME = "productos";

export async function crearProducto(data: ProductoInput): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    nombre: data.nombre.trim(),
    categoria: data.categoria.trim(),
    precio: data.precio,
    stock: data.stock,
    proveedor: {
      nombre: data.proveedor.nombre.trim(),
      ciudad: data.proveedor.ciudad.trim(),
    },
  });

  return docRef.id;
}

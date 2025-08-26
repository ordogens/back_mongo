import { Schema, model, Document } from "mongoose";

// Interfaz para definir los tipos de datos
export interface IUsuario extends Document {
  id:number;
  nombre: string;
  email: string;
  edad: number;
}

// Estructura del usuario en la BD
const UsuarioSchema = new Schema<IUsuario>({
  id: { type: Number, required: true },
  nombre: { type: String, required: true },
  email: { type: String, required: true },
  edad: { type: Number, required: true }
});

// Exportamos el modelo para usarlo
export default model<IUsuario>("Usuario", UsuarioSchema);

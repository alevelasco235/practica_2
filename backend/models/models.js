import {Schema, model} from 'mongoose'

const Esqueleto_Tabla = new Schema({
        Edad: Number,
        GeneroUsuario: String,
        TiempoUsoDiario: Number,
        TipoDispositivo: String,
        GeneroPelicula: String,
        DuracionPelicula: Number,
        Calificacion: Number,
        VioCompleta: String
})

export const Tabla = new model("Tabla de coches", Esqueleto_Tabla)
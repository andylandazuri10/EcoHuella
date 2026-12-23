
// Tipos de transporte disponibles
export type TipoTransporte =
    | 'car'
    | 'bus'
    | 'motorcycle'
    | 'taxi'
    | 'bicycle'
    | 'walking';

// Tipos de alimentación disponibles
export type TipoDieta =
    | 'omnivore'
    | 'vegetarian'
    | 'vegan';

// Información ingresada por el usuario
export interface DatosUsuario {
    electricidad: number;
    cilindrosGas: number;
    pesoCilindro: number;
    kilometrosSemanales: number;
    tipoTransporte: TipoTransporte;
    ocupantes: number;
    dieta: TipoDieta;
    comprasMensuales: number;
    residuosSemanales: number;
    personasHogar: number;
}

// Categorías de emisiones
export type CategoriaEmision =
    | 'electricidad'
    | 'gas'
    | 'transporte'
    | 'alimentacion'
    | 'consumo';

// Resultado individual de cada categoría
export interface ResultadoCategoria {
    categoria: CategoriaEmision;
    emisiones: number;
}

// Resultado general de la calculadora
export interface ResultadoHuella {
    total: number;
    categorias: ResultadoCategoria[];
    fechaCalculo: Date;
}

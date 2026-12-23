
export interface FactorEmision {
    valor: number;
    unidad: string;
    fuente: string;
    anio: number;
}

// Factores de emisión documentados
export const FACTORES_EMISION = {

    electricidad: {
        valor: 0.1616,
        unidad: 'kg CO2e/kWh',
        fuente: 'CENACE - Factor de emisión del SNI 2024',
        anio: 2024
    } satisfies FactorEmision,

    gas: {
        valor: 2.93936,
        unidad: 'kg CO2e/kg GLP',
        fuente: 'DESNZ 2026 - GLP',
        anio: 2026
    } satisfies FactorEmision,

    transporte: {

        automovil: {
            valor: 0.16152,
            unidad: 'kg CO2e/vehiculo-km',
            fuente: 'DESNZ 2026 - Automovil',
            anio: 2026
        } satisfies FactorEmision,

        autobus: {
            valor: 0.10151,
            unidad: 'kg CO2e/pasajero-km',
            fuente: 'DESNZ 2026 - Autobus',
            anio: 2026
        } satisfies FactorEmision,

        motocicleta: {
            valor: 0.114,
            unidad: 'kg CO2e/vehiculo-km',
            fuente: 'DESNZ 2026 - Motocicleta',
            anio: 2026
        } satisfies FactorEmision,

        taxi: {
            valor: 0.208,
            unidad: 'kg CO2e/vehiculo-km',
            fuente: 'DESNZ 2026 - Taxi',
            anio: 2026
        } satisfies FactorEmision,

        bicicleta: {
            valor: 0,
            unidad: 'kg CO2e/km',
            fuente: 'Emisiones operativas directas',
            anio: 2026
        } satisfies FactorEmision,

        caminata: {
            valor: 0,
            unidad: 'kg CO2e/km',
            fuente: 'Emisiones operativas directas',
            anio: 2026
        } satisfies FactorEmision

    },

    residuos: {
        valor: 0.3318,
        unidad: 'kg CO2e/kg de residuos',
        fuente: 'Estudio de gestión de residuos de Quito',
        anio: 2023
    } satisfies FactorEmision,

    alimentacion: {

        omnivora: {
            valor: 7.04,
            unidad: 'kg CO2e/persona/dia',
            fuente: 'Scarborough et al. 2023 - Consumo medio de carne',
            anio: 2023
        } satisfies FactorEmision,

        vegetariana: {
            valor: 4.16,
            unidad: 'kg CO2e/persona/dia',
            fuente: 'Scarborough et al. 2023 - Dieta vegetariana',
            anio: 2023
        } satisfies FactorEmision,

        vegana: {
            valor: 2.47,
            unidad: 'kg CO2e/persona/dia',
            fuente: 'Scarborough et al. 2023 - Dieta vegana',
            anio: 2023
        } satisfies FactorEmision

    }
    
};

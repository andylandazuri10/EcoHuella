
import type { DatosUsuario } from '../types';
import { FACTORES_EMISION } from '../data/factores';

// Resultado de los cálculos energéticos
interface ResultadoEnergia {
    electricidad: number;
    gas: number;
    subtotal: number;
}

// Calcula las emisiones de electricidad y GLP
export function calcularEmisionesEnergia(
    datos: DatosUsuario
): ResultadoEnergia {

    if (datos.personasHogar <= 0) {
        throw new Error('El número de habitantes debe ser mayor a cero.');
    }

    // Electricidad anual por persona
    const emisionesElectricidad =
        (datos.electricidad * 12 *
        FACTORES_EMISION.electricidad.valor) /
        datos.personasHogar;

    // Emisiones anuales de GLP por persona
    const emisionesGas =
        (datos.cilindrosGas *
        datos.pesoCilindro *
        FACTORES_EMISION.gas.valor) /
        datos.personasHogar;

    // Subtotal de las dos categorías
    const subtotal =
        emisionesElectricidad + emisionesGas;

    return {
        electricidad: emisionesElectricidad,
        gas: emisionesGas,
        subtotal: subtotal
    };
}

export function calcularEmisionesTransporte(
    datos: DatosUsuario
): number {

    if (datos.kilometrosSemanales < 0) {
        throw new Error('Los kilómetros no pueden ser negativos.');
    }

    if (datos.ocupantes < 1) {
        throw new Error('Debe existir al menos un ocupante.');
    }

    const kilometrosAnuales =
        datos.kilometrosSemanales * 52;

    let factor = 0;
    let emisiones = 0;

    switch (datos.tipoTransporte) {

        case 'car':
            factor = FACTORES_EMISION.transporte.automovil.valor;
            emisiones = (kilometrosAnuales * factor) / datos.ocupantes;
            break;

        case 'bus':
            factor = FACTORES_EMISION.transporte.autobus.valor;
            emisiones = kilometrosAnuales * factor;
            break;

        case 'motorcycle':
            factor = FACTORES_EMISION.transporte.motocicleta.valor;
            emisiones = (kilometrosAnuales * factor) / datos.ocupantes;
            break;

        case 'taxi':
            factor = FACTORES_EMISION.transporte.taxi.valor;
            emisiones = (kilometrosAnuales * factor) / datos.ocupantes;
            break;

        case 'bicycle':
            factor = FACTORES_EMISION.transporte.bicicleta.valor;
            emisiones = kilometrosAnuales * factor;
            break;

        case 'walking':
            factor = FACTORES_EMISION.transporte.caminata.valor;
            emisiones = kilometrosAnuales * factor;
            break;
    }

    return emisiones;
}

export function calcularEmisionesAlimentacion(
    datos: DatosUsuario
): number {

    let factor = 0;

    switch (datos.dieta) {

        case 'omnivore':
            factor = FACTORES_EMISION.alimentacion.omnivora.valor;
            break;

        case 'vegetarian':
            factor = FACTORES_EMISION.alimentacion.vegetariana.valor;
            break;

        case 'vegan':
            factor = FACTORES_EMISION.alimentacion.vegana.valor;
            break;
    }

    // Convertir emisiones diarias a anuales
    const emisionesAnuales = factor * 365;

    return emisionesAnuales;
}

export function calcularEmisionesResiduos(
    datos: DatosUsuario
): number {

    if (datos.residuosSemanales < 0) {
        throw new Error('Los residuos no pueden ser negativos.');
    }

    // Convertir residuos semanales a anuales
    const residuosAnuales =
        datos.residuosSemanales * 52;

    // Calcular emisiones anuales
    const emisiones =
        residuosAnuales * FACTORES_EMISION.residuos.valor;

    return emisiones;
}

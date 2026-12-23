
import './style.css';
import {
    calcularEmisionesEnergia,
    calcularEmisionesTransporte,
    calcularEmisionesAlimentacion,
    calcularEmisionesResiduos
} from './services/calculadora';
import type { DatosUsuario } from './types';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('No se encontró el contenedor principal.');
}

app.innerHTML = `
  <header class="header">
    <div class="container nav">
      <a href="#" class="logo">
        <span class="logo-icon">E</span>
        <span>EcoHuella</span>
      </a>

      <nav>
        <a href="#inicio">Inicio</a>
        <a href="#calculadora">Calculadora</a>
        <a href="#resultados">Resultados</a>
      </nav>

      <span class="country">ECUADOR</span>
    </div>
  </header>

  <main>
    <section class="hero container" id="inicio">
      <div class="hero-content">
        <span class="eyebrow">HUELLA DE CARBONO PERSONAL</span>

        <h1>
          Conoce tu impacto.<br />
          <span>Transforma tu futuro.</span>
        </h1>

        <p>
          Descubre cuántas emisiones de CO₂e generan tus
          actividades cotidianas y encuentra formas de
          reducir tu impacto ambiental.
        </p>

        <a href="#calculadora" class="button">
          Comenzar cálculo →
        </a>

        <div class="hero-note">
          <span>◷</span>
          Menos de 5 minutos
          <span class="separator">·</span>
          Resultado personalizado
        </div>
      </div>

      <div class="hero-visual">
        <div class="earth-circle">
          <span>🌎</span>
        </div>
        <div class="visual-caption">
          <strong>Un planeta,</strong>
          <span>miles de decisiones.</span>
        </div>
      </div>
    </section>

    <section class="calculator-section" id="calculadora">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">TU ESTILO DE VIDA</span>
          <h2>Calculemos tu huella</h2>
          <p>
            Completa los siguientes datos sobre tus actividades
            habituales. Utilizaremos esta información para
            estimar tus emisiones anuales.
          </p>
        </div>

        <form id="carbon-form">

          <div class="form-card">
            <div class="card-heading">
              <span class="category-number">01</span>
              <div>
                <h3>Electricidad del hogar</h3>
                <p>Consumo energético mensual.</p>
              </div>
            </div>

            <label for="electricity">
              Consumo mensual de electricidad (kWh)
            </label>
            <input
              type="number"
              id="electricity"
              name="electricity"
              min="0"
              step="any"
              placeholder="Ej. 150"
              required
            />

            <label for="personas">
              Número de personas que viven en el hogar
            </label>

            <input
              type="number"
              id="personas"
              name="personas"
              min="1"
              step="1"
              value="1"
              required
            />
          </div>

          <div class="form-card">
            <div class="card-heading">
              <span class="category-number">02</span>
              <div>
                <h3>Gas doméstico</h3>
                <p>Uso de cilindros de GLP.</p>
              </div>
            </div>

            <label for="gas">
              Cilindros utilizados al año
            </label>
            <input
              type="number"
              id="gas"
              name="gas"
              min="0"
              step="any"
              placeholder="Ej. 12"
              required
            />

            <label for="gas-weight">
              Peso del cilindro (kg)
            </label>
            <select id="gas-weight" name="gasWeight">
              <option value="15">15 kg</option>
              <option value="45">45 kg</option>
              <option value="custom">Otro peso (kg)</option>
            </select>

            <input
              type="number"
              id="custom-gas-weight"
              name="customGasWeight"
              min="0"
              step="any"
              placeholder="Ingresa el peso en kg"
              hidden
            />
          </div>

          <div class="form-card">
            <div class="card-heading">
              <span class="category-number">03</span>
              <div>
                <h3>Transporte terrestre</h3>
                <p>Desplazamientos habituales por semana.</p>
              </div>
            </div>

            <label for="transport">
              Medio de transporte principal
            </label>
            <select id="transport" name="transport" required>
              <option value="">Selecciona una opción</option>
              <option value="car">Automóvil</option>
              <option value="bus">Autobús</option>
              <option value="motorcycle">Motocicleta</option>
              <option value="taxi">Taxi</option>
              <option value="bicycle">Bicicleta</option>
              <option value="walking">Caminata</option>
            </select>

            <label for="kilometers">
              Kilómetros recorridos por semana
            </label>
            <input
              type="number"
              id="kilometers"
              name="kilometers"
              min="0"
              step="any"
              placeholder="Ej. 50"
              required
            />

            <label for="occupants">
              Número de ocupantes (incluyéndote)
            </label>
            <input
              type="number"
              id="occupants"
              name="occupants"
              min="1"
              step="1"
              value="1"
              required
            />
          </div>

          <div class="form-card">
            <div class="card-heading">
              <span class="category-number">04</span>
              <div>
                <h3>Alimentación</h3>
                <p>Tipo de alimentación habitual.</p>
              </div>
            </div>

            <label for="diet">
              ¿Qué tipo de dieta llevas?
            </label>
            <select id="diet" name="diet" required>
              <option value="">Selecciona tu dieta</option>
              <option value="omnivore">Omnívora</option>
              <option value="vegetarian">Vegetariana</option>
              <option value="vegan">Vegana</option>
            </select>
          </div>

          <div class="form-card">
            <div class="card-heading">
              <span class="category-number">05</span>
              <div>
                <h3>Consumo y residuos</h3>
                <p>Compras y generación de residuos.</p>
              </div>
            </div>

            <label for="purchases">
              Gasto mensual en compras (USD)
            </label>
            <input
              type="number"
              id="purchases"
              name="purchases"
              min="0"
              step="any"
              placeholder="Ej. 100"
              required
            />

            <label for="waste">
              Residuos generados por semana (kg)
            </label>
            <input
              type="number"
              id="waste"
              name="waste"
              min="0"
              step="any"
              placeholder="Ej. 5"
              required
            />
          </div>

          <div class="form-footer">
            <p>
              Tus respuestas serán utilizadas para estimar
              tu huella de carbono personal.
            </p>
            <button type="submit" class="button">
              Calcular mi huella →
            </button>
          </div>

        </form>
      </div>
    </section>

    <section class="results-section container" id="resultados">
      <span class="eyebrow">TU IMPACTO AMBIENTAL</span>
      <h2>Tu resultado aparecerá aquí</h2>
      <p>
        Una vez implementado el motor de cálculo,
        podrás consultar tus emisiones anuales y
        las oportunidades para reducirlas.
      </p>
    </section>
  </main>

  <footer class="footer">
    <div class="container">
      <span>EcoHuella © 2026</span>
      <span>Calculadora de huella de carbono · Ecuador</span>
    </div>
  </footer>
`;

// Obtener el formulario y los elementos necesarios
const formulario = document.querySelector<HTMLFormElement>(
    '#carbon-form'
);

const resultados = document.querySelector<HTMLElement>(
    '#resultados'
);

const selectorGas = document.querySelector<HTMLSelectElement>(
    '#gas-weight'
);

const pesoPersonalizado = document.querySelector<HTMLInputElement>(
    '#custom-gas-weight'
);

// Mostrar campo de peso personalizado cuando corresponda
selectorGas?.addEventListener('change', () => {

    const personalizado = selectorGas.value === 'custom';

    if (pesoPersonalizado) {
        pesoPersonalizado.hidden = !personalizado;
        pesoPersonalizado.required = personalizado;
    }

});

// Procesar el formulario
formulario?.addEventListener('submit', (event) => {

    event.preventDefault();

    if (!formulario || !resultados) {
        return;
    }

    const datosFormulario = new FormData(formulario);

    // Obtener el peso del cilindro
    const pesoSeleccionado = datosFormulario.get('gasWeight');

    const pesoCilindro = pesoSeleccionado === 'custom'
        ? Number(datosFormulario.get('customGasWeight'))
        : Number(pesoSeleccionado);

    // Construir el objeto con los datos del usuario
    const datosUsuario: DatosUsuario = {

        electricidad: Number(datosFormulario.get('electricity')),

        personasHogar: Number(datosFormulario.get('personas')),

        cilindrosGas: Number(datosFormulario.get('gas')),

        pesoCilindro: pesoCilindro,

        kilometrosSemanales: Number(datosFormulario.get('kilometers')),

        tipoTransporte: datosFormulario.get('transport') as DatosUsuario['tipoTransporte'],

        ocupantes: Number(datosFormulario.get('occupants')),

        dieta: datosFormulario.get('diet') as DatosUsuario['dieta'],

        comprasMensuales: Number(datosFormulario.get('purchases')),

        residuosSemanales: Number(datosFormulario.get('waste'))

    };

    // Ejecutar el motor de cálculo energético
    try {

        const resultado = calcularEmisionesEnergia(datosUsuario);
        const emisionesTransporte =
        calcularEmisionesTransporte(datosUsuario);
        const emisionesAlimentacion =
        calcularEmisionesAlimentacion(datosUsuario);
        const emisionesResiduos =
        calcularEmisionesResiduos(datosUsuario) / datosUsuario.personasHogar;
        const subtotalGeneral =
        resultado.subtotal +
        emisionesTransporte +
        emisionesAlimentacion +
        emisionesResiduos;

        const categoriasDashboard = [
            { nombre: 'Electricidad', valor: resultado.electricidad },
            { nombre: 'Gas doméstico', valor: resultado.gas },
            { nombre: 'Transporte', valor: emisionesTransporte },
            { nombre: 'Alimentación', valor: emisionesAlimentacion },
            { nombre: 'Residuos', valor: emisionesResiduos }
        ];

        const porcentaje = (valor: number): number =>
            subtotalGeneral > 0 ? (valor / subtotalGeneral) * 100 : 0;

        const mayorCategoria = categoriasDashboard.reduce(
            (mayor, actual) => actual.valor > mayor.valor ? actual : mayor,
            categoriasDashboard[0]
        );

        resultados.innerHTML = `
            <section class="dashboard">

                <div class="dashboard-header">
                    <div>
                        <span class="dashboard-label">RESULTADO DE TU ANÁLISIS</span>
                        <h2>Tu huella de carbono</h2>
                        <p>Resumen de tus emisiones estimadas.</p>
                    </div>
                    <span class="dashboard-icon">🌱</span>
                </div>

                <div class="dashboard-summary">
                    <div class="summary-main">
                        <span>Huella de carbono anual</span>
                        <strong>${subtotalGeneral.toFixed(2)}</strong>
                        <small>kg CO₂e / año</small>
                    </div>

                    <div class="summary-secondary">
                        <div>
                            <span>Promedio mensual</span>
                            <strong>${(subtotalGeneral / 12).toFixed(2)} kg</strong>
                        </div>
                        <div>
                            <span>Mayor fuente de emisiones</span>
                            <strong>${mayorCategoria.nombre}</strong>
                        </div>
                    </div>
                </div>

                <div class="dashboard-section">
                    <h3>Distribución de emisiones</h3>
                    <p>Contribución de cada categoría a tu huella total.</p>

                    <div class="emissions-list">
                        ${categoriasDashboard.map(categoria => `
                            <div class="emission-item">
                                <div class="emission-info">
                                    <span>${categoria.nombre}</span>
                                    <strong>${categoria.valor.toFixed(2)} kg</strong>
                                </div>

                                <div class="progress-track">
                                    <div class="progress-fill"
                                        style="width: ${porcentaje(categoria.valor)}%">
                                    </div>
                                </div>

                                <small>${porcentaje(categoria.valor).toFixed(1)}% del total</small>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="dashboard-recommendation">
                    <h3>Recomendación para ti</h3>
                    <p>
                        Tu principal fuente de emisiones es
                        <strong>${mayorCategoria.nombre.toLowerCase()}</strong>.
                        Enfocar tus esfuerzos en esta categoría puede ayudarte
                        a reducir tu huella de carbono.
                    </p>
                </div>

                <p class="dashboard-note">
                    Estimación basada en los datos ingresados y los factores de emisión
                    utilizados por EcoHuella. Las compras mensuales no están incluidas.
                </p>

            </section>
        `;

        resultados.scrollIntoView({
            behavior: 'smooth'
        });

    } catch (error) {

        alert(
            error instanceof Error
                ? error.message
                : 'Ocurrió un error al realizar el cálculo.'
        );

    }

});

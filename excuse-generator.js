#!/usr/bin/env node

/**
 * Generador de Excusas
 * Un simple generador de excusas creativas para diferentes situaciones
 */

// Sujetos posibles que pueden iniciar una excusa
const who = [
  "Mi jefe",
  "Mi profesor",
  "Mi madre",
  "Mi mejor amigo",
  "Mi novia/novio",
  "Mi cliente",
  "El médico",
  "Mi hermano"
];

// Acciones en pasado que pueden formar parte de una excusa
const action = [
  "se conectó sin previo aviso",
  "bloqueó mi dispositivo",
  "interrumpió mi reunión",
  "llegó sin avisarme",
  "llamó de emergencia",
  "envió un mensaje urgente",
  "tuvo un problema inesperado",
  "necesitaba hablar conmigo inmediatamente"
];

// Objetos o situaciones relacionadas con la excusa
const what = [
  "mi computadora",
  "mi teléfono",
  "la conexión a internet",
  "mi coche",
  "el tráfico",
  "una reunión importante",
  "un problema de salud",
  "un archivo importante",
  "una emergencia familiar",
  "el sistema de mi empresa"
];

// Referencias de tiempo
const when = [
  "hoy",
  "ayer",
  "esta mañana",
  "esta tarde",
  "esta noche",
  "el fin de semana pasado",
  "hace poco",
  "hace unos minutos",
  "a primera hora",
  "al mediodía",
  "justo cuando salía de casa",
  "en el momento más inoportuno"
];

// Categorías de excusas
const excusas = {
  trabajo: [
    "Mi conexión a internet se cayó en el momento crítico",
    "Tenía una reunión de emergencia que no estaba en el calendario",
    "Mi sistema se bloqueó y perdí el archivo sin guardar",
    "Recibí una llamada importante de un cliente",
    "Tuve que resolver un problema urgente de un compañero"
  ],
  escuela: [
    "Olvidé la tarea en casa",
    "Tuve un imprevisto familiar esta mañana",
    "El autobús llegó tarde",
    "Mi mascota comió mi tarea",
    "No vi el email sobre la fecha de entrega"
  ],
  cita: [
    "Tuve un problema de último minuto en el trabajo",
    "Me perdí en el camino",
    "Mi coche se descompuso",
    "Surgió una emergencia familiar",
    "Confundí la hora y el lugar"
  ],
  general: [
    "Se me olvidó completamente",
    "Estaba esperando una llamada importante",
    "Tuve un día muy ocupado",
    "Algo inesperado surgió",
    "Perdonaré que no pude estar disponible"
  ]
};

/**
 * Genera una excusa dinámica combinando who, action, what y when
 * @returns {string} Una excusa generada aleatoriamente
 */
function generarExcusaDinamica() {
  const sujeto = who[Math.floor(Math.random() * who.length)];
  const accion = action[Math.floor(Math.random() * action.length)];
  const cosa = what[Math.floor(Math.random() * what.length)];
  const tiempo = when[Math.floor(Math.random() * when.length)];
  
  return `${sujeto} ${accion} ${cosa} ${tiempo}`;
}

/**
 * Obtiene un valor aleatorio de un array
 * @param {array} array - Array del cual obtener un valor aleatorio
 * @returns {string} Un valor aleatorio del array
 */
function obtenerValorAleatorio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Obtiene una excusa aleatoria de una categoría específica
 * @param {string} categoria - Categoría de la excusa (trabajo, escuela, cita, general)
 * @returns {string} Una excusa aleatoria
 */
function generarExcusa(categoria = 'general') {
  const categoriasDisponibles = Object.keys(excusas);
  
  // Validar que la categoría exista
  if (!categoriasDisponibles.includes(categoria)) {
    console.error(`Categoría no válida. Use: ${categoriasDisponibles.join(', ')}`);
    return null;
  }

  const listaExcusas = excusas[categoria];
  const indiceAleatorio = Math.floor(Math.random() * listaExcusas.length);
  return listaExcusas[indiceAleatorio];
}

/**
 * Obtiene una excusa aleatoria de cualquier categoría
 * @returns {string} Una excusa completamente aleatoria
 */
function generarExcusaAleatoria() {
  const categorias = Object.keys(excusas);
  const categoriaAleatoria = categorias[Math.floor(Math.random() * categorias.length)];
  return generarExcusa(categoriaAleatoria);
}

/**
 * Obtiene múltiples excusas
 * @param {number} cantidad - Número de excusas a generar
 * @param {string} categoria - Categoría de las excusas
 * @returns {array} Array de excusas
 */
function generarMultiplesExcusas(cantidad = 1, categoria = 'general') {
  const resultado = [];
  for (let i = 0; i < cantidad; i++) {
    resultado.push(generarExcusa(categoria));
  }
  return resultado;
}

/**
 * Obtiene todas las categorías disponibles
 * @returns {array} Array de categorías
 */
function obtenerCategorias() {
  return Object.keys(excusas);
}

// Exportar las funciones para usar como módulo
module.exports = {
  who,
  action,
  what,
  when,
  generarExcusaDinamica,
  obtenerValorAleatorio,
  generarExcusa,
  generarExcusaAleatoria,
  generarMultiplesExcusas,
  obtenerCategorias
};

// Si se ejecuta directamente desde la línea de comandos
if (require.main === module) {
  // Generar una excusa dinámica concatenando valores aleatorios
  const excuse = `${who[Math.floor(Math.random() * who.length)]} ${action[Math.floor(Math.random() * action.length)]} ${what[Math.floor(Math.random() * what.length)]} ${when[Math.floor(Math.random() * when.length)]}`;
  
  console.log(`\n💡 Excusa generada:\n${excuse}\n`);
  
  // Procesar argumentos de línea de comandos
  const args = process.argv.slice(2);
  const comando = args[0];
  const categoria = args[1] || 'general';
  const cantidad = parseInt(args[2]) || 1;

  if (!comando || comando === 'ayuda' || comando === '--help') {
    console.log(`
╔════════════════════════════════════════════════════════╗
║         GENERADOR DE EXCUSAS - Node.js                 ║
╚════════════════════════════════════════════════════════╝

USO:
  node excuse-generator.js [comando] [categoría] [cantidad]

COMANDOS:
  generar       - Genera una excusa (comando por defecto)
  aleatoria     - Genera una excusa completamente aleatoria
  multiples     - Genera múltiples excusas
  categorias    - Lista todas las categorías disponibles
  ayuda         - Muestra esta ayuda

CATEGORÍAS:
  trabajo, escuela, cita, general

EJEMPLOS:
  node excuse-generator.js generar trabajo
  node excuse-generator.js aleatoria
  node excuse-generator.js multiples general 3
  node excuse-generator.js categorias
    `);
  } else if (comando === 'generar') {
    const excusa = generarExcusa(categoria);
    console.log(`\n📝 Excusa (${categoria}):\n${excusa}\n`);
  } else if (comando === 'aleatoria') {
    const excusa = generarExcusaAleatoria();
    console.log(`\n🎲 Excusa aleatoria:\n${excusa}\n`);
  } else if (comando === 'multiples') {
    const excusas = generarMultiplesExcusas(cantidad, categoria);
    console.log(`\n📋 ${cantidad} excusas (${categoria}):\n`);
    excusas.forEach((excusa, index) => {
      console.log(`${index + 1}. ${excusa}`);
    });
    console.log();
  } else if (comando === 'categorias') {
    const cats = obtenerCategorias();
    console.log(`\n📂 Categorías disponibles:\n${cats.map(c => `  • ${c}`).join('\n')}\n`);
  } else {
    // Si no es un comando válido, tratar como categoría
    const excusa = generarExcusa(comando);
    if (excusa) {
      console.log(`\n📝 Excusa (${comando}):\n${excusa}\n`);
    } else {
      console.log(`\n❌ Comando o categoría no reconocidos. Use "node excuse-generator.js ayuda"\n`);
    }
  }
}

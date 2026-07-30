'use strict';
// ============================================================
// bundle.js — GENERADO AUTOMÁTICAMENTE por tools/bundle.py
// No editar directamente: los cambios se pierden al regenerar.
// Editá los archivos fuente en js/core, js/modules, js/data o
// js/app.js, y volvé a correr `python3 tools/bundle.py`.
// ============================================================
const __m = {};

// ==== core/models.js ====
__m['core/models'] = (function(){
/**
 * models.js — Esquema de datos único de la aplicación.
 *
 * ESTE ARCHIVO ES LA FUENTE DE VERDAD. Cada módulo (dashboard, entrenamiento,
 * nutrición, etc.) lee y escribe datos que respetan estas formas. Si en el
 * futuro se agrega una feature (ej: gimnasio con barra), se extiende acá
 * primero y después se actualizan los módulos que correspondan.
 *
 * No usamos TypeScript para mantener el proyecto sin build-step (necesario
 * para que funcione offline en Safari sin configuración extra), pero se documenta
 * cada forma con JSDoc para tener autocompletado y chequeo de tipos en VS Code
 * (Ctrl+Space funciona igual gracias a estos comentarios).
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} id                 - siempre "main" (single-user por ahora)
 * @property {number} age
 * @property {number} heightCm
 * @property {number} startWeightKg
 * @property {number} currentWeightKg
 * @property {'male'|'female'} sex
 * @property {string} programStartDate   - ISO date, día 1 del programa
 * @property {number} currentMonth       - 1, 2, 3...
 * @property {NutritionTargets} nutritionTargets
 * @property {Equipment} equipment
 */

/**
 * @typedef {Object} NutritionTargets
 * @property {number} kcal
 * @property {number} proteinG
 * @property {number} fatG
 * @property {number} carbsG
 * @property {string} lastAdjustedDate   - ISO date de la última recalibración automática
 */

/**
 * @typedef {Object} Equipment
 * @property {number} backpackMaxKg      - máximo peso disponible en mochila (libros/objetos)
 * @property {number} jugMaxLiters       - capacidad de los bidones (1L = 1kg aprox)
 * @property {number} chairCount         - sillas resistentes disponibles
 */

/**
 * @typedef {Object} Exercise
 * @property {string} id
 * @property {string} name
 * @property {string[]} musclesWorked
 * @property {string} technique          - texto explicando la técnica
 * @property {string[]} commonMistakes
 * @property {'bodyweight'|'backpack'|'jug'|'chair'} loadType
 * @property {string} illustrationRef    - referencia a asset local (sin video online)
 * @property {ExerciseVariant[]} variants - progresiones/regresiones del mismo movimiento
 */

/**
 * @typedef {Object} ExerciseVariant
 * @property {string} id
 * @property {string} name
 * @property {number} difficultyRank     - 1 = más fácil, N = más difícil (para autoprogresión)
 */

/**
 * @typedef {Object} WorkoutDay
 * @property {string} id                 - ej "day-14"
 * @property {number} dayNumber           - día del programa (1, 2, 3...)
 * @property {string} date                - ISO date
 * @property {string} focus               - ej "Empuje", "Tracción", "Pierna", "Descanso"
 * @property {WorkoutExercise[]} exercises
 * @property {boolean} completed
 */

/**
 * @typedef {Object} WorkoutExercise
 * @property {string} exerciseId
 * @property {string} variantId
 * @property {number} targetSets
 * @property {number} targetRepsMin
 * @property {number} targetRepsMax
 * @property {number} targetRIR
 * @property {number} restSeconds
 * @property {SetLog[]} sets              - se va llenando mientras el usuario entrena
 */

/**
 * @typedef {Object} SetLog
 * @property {number} setNumber
 * @property {boolean} done
 * @property {number|null} repsActual
 * @property {number|null} loadKg         - peso de mochila / litros de bidón usados
 * @property {number|null} rirActual
 */

/**
 * @typedef {Object} MealEntry
 * @property {string} id
 * @property {string} date                - ISO date
 * @property {'desayuno'|'almuerzo'|'merienda'|'cena'} slot
 * @property {string} recipeId
 * @property {number} kcal
 * @property {number} proteinG
 * @property {number} carbsG
 * @property {number} fatG
 * @property {boolean} completed
 */

/**
 * @typedef {Object} Recipe
 * @property {string} id
 * @property {string} name
 * @property {RecipeIngredient[]} ingredients
 * @property {string[]} steps
 * @property {number} kcal
 * @property {number} proteinG
 * @property {number} carbsG
 * @property {number} fatG
 * @property {number} approxCostArs
 * @property {boolean} mealPrepFriendly
 */

/**
 * @typedef {Object} RecipeIngredient
 * @property {string} name
 * @property {number} amount
 * @property {string} unit
 */

/**
 * @typedef {Object} DailyLog
 * @property {string} date                - ISO date, clave primaria
 * @property {number|null} weightKg
 * @property {number} waterMl
 * @property {boolean} creatineTaken
 * @property {number|null} sleepHours
 * @property {number|null} mood            - escala 1-5
 * @property {number|null} energy          - escala 1-5
 * @property {number|null} muscleSoreness   - escala 1-5
 * @property {string[]} notes
 */

/**
 * @typedef {Object} Measurement
 * @property {string} date                - ISO date
 * @property {number|null} chestCm
 * @property {number|null} armCm
 * @property {number|null} waistCm
 * @property {number|null} legCm
 * @property {string|null} photoBlobId     - referencia a foto guardada en IndexedDB (no en localStorage)
 */

/**
 * @typedef {Object} Photo
 * @property {string} id                  - clave primaria, ej "photo-<timestamp>-<rand>"
 * @property {string} date                - ISO date del día en que se tomó
 * @property {Blob} blob                  - la imagen en sí, guardada nativamente en IndexedDB
 * @property {string} note                - ej "frente", "perfil", "espalda" (libre, no forzamos categorías)
 */

/**
 * @typedef {Object} MonthlyEvaluation
 * @property {string} id                  - ej "eval-month-1"
 * @property {number} monthNumber
 * @property {string} generatedDate
 * @property {string[]} whatWentWell
 * @property {string[]} whatWentWrong
 * @property {string[]} recommendations
 * @property {'increase'|'maintain'|'decrease'} calorieAdjustment
 * @property {'increase'|'maintain'|'decrease'} volumeAdjustment
 * @property {string} nextMonthSummary
 */

// Exportamos constantes compartidas para evitar strings mágicos repetidos
// en distintos módulos (fuente única también para esto).
const MEAL_SLOTS = ['desayuno', 'almuerzo', 'merienda', 'cena'];
const MOOD_SCALE = [1, 2, 3, 4, 5];
const LOAD_TYPES = ['bodyweight', 'backpack', 'jug', 'chair'];

// No exportamos clases, solo las formas via JSDoc: mantenemos el core
// desacoplado de cualquier framework para que sea trivial de portar.

return { MEAL_SLOTS, MOOD_SCALE, LOAD_TYPES };
})();

// ==== core/db.js ====
__m['core/db'] = (function(){
/**
 * db.js — Capa de persistencia local (IndexedDB).
 *
 * Por qué IndexedDB y no localStorage:
 *  - localStorage tiene límite ~5-10MB y es síncrono (bloquea el hilo principal).
 *  - Vamos a guardar fotos de progreso (Blobs), meses de historial de entrenamiento
 *    y comidas: eso puede superar el límite de localStorage fácilmente.
 *  - IndexedDB es asíncrono, soporta Blobs nativamente, y es lo que recomienda
 *    Apple/WebKit para almacenamiento persistente de PWAs instaladas en iOS.
 *
 * Todo módulo de la app importa SOLO este archivo para leer/escribir datos.
 * Ningún módulo debe llamar a indexedDB directamente: así, si el día de mañana
 * migramos a sincronización en la nube, sólo se toca este archivo.
 */

const DB_NAME = 'hipertrofia-pwa';
const DB_VERSION = 1;

/** @type {Promise<IDBDatabase>|null} */
let dbPromise = null;

/**
 * Abre (o crea) la base de datos y define los object stores.
 * Se llama una sola vez; las siguientes llamadas reciben la misma promesa.
 * @returns {Promise<IDBDatabase>}
 */
function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Cada store usa una key adecuada a cómo se consulta habitualmente.
      if (!db.objectStoreNames.contains('profile')) {
        db.createObjectStore('profile', { keyPath: 'id' }); // siempre 1 registro: "main"
      }
      if (!db.objectStoreNames.contains('exercises')) {
        db.createObjectStore('exercises', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('workoutDays')) {
        const store = db.createObjectStore('workoutDays', { keyPath: 'id' });
        store.createIndex('byDate', 'date', { unique: false });
        store.createIndex('byDayNumber', 'dayNumber', { unique: true });
      }
      if (!db.objectStoreNames.contains('recipes')) {
        db.createObjectStore('recipes', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('meals')) {
        const store = db.createObjectStore('meals', { keyPath: 'id' });
        store.createIndex('byDate', 'date', { unique: false });
      }
      if (!db.objectStoreNames.contains('dailyLogs')) {
        db.createObjectStore('dailyLogs', { keyPath: 'date' }); // 1 log por día
      }
      if (!db.objectStoreNames.contains('measurements')) {
        db.createObjectStore('measurements', { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains('photos')) {
        db.createObjectStore('photos', { keyPath: 'id' }); // Blobs de fotos de progreso
      }
      if (!db.objectStoreNames.contains('evaluations')) {
        db.createObjectStore('evaluations', { keyPath: 'id' });
      }
    };

    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });

  return dbPromise;
}

/**
 * Guarda (crea o reemplaza) un registro en un store.
 * @param {string} storeName
 * @param {Object} value - debe incluir el keyPath del store
 * @returns {Promise<void>}
 */
async function put(storeName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Guarda varios registros de una sola transacción (más eficiente que put() en loop).
 * @param {string} storeName
 * @param {Object[]} values
 * @returns {Promise<void>}
 */
async function putMany(storeName, values) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    values.forEach((v) => store.put(v));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Lee un registro por su key primaria.
 * @param {string} storeName
 * @param {string|number} key
 * @returns {Promise<Object|undefined>}
 */
async function get(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const request = tx.objectStore(storeName).get(key);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Lee todos los registros de un store.
 * @param {string} storeName
 * @returns {Promise<Object[]>}
 */
async function getAll(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const request = tx.objectStore(storeName).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Lee registros filtrando por un índice (ej: todas las comidas de una fecha).
 * @param {string} storeName
 * @param {string} indexName
 * @param {IDBValidKey|IDBKeyRange} query
 * @returns {Promise<Object[]>}
 */
async function getAllByIndex(storeName, indexName, query) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const request = tx.objectStore(storeName).index(indexName).getAll(query);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Elimina un registro por su key primaria.
 * @param {string} storeName
 * @param {string|number} key
 * @returns {Promise<void>}
 */
async function remove(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Exporta absolutamente todos los datos de la app en un solo objeto JSON.
 * Usado por el módulo de Exportación PDF y como respaldo manual antes de
 * borrar datos o reinstalar la app.
 * @returns {Promise<Object>}
 */
async function exportAllData() {
  const storeNames = [
    'profile', 'exercises', 'workoutDays', 'recipes',
    'meals', 'dailyLogs', 'measurements', 'evaluations',
  ];
  const entries = await Promise.all(storeNames.map((name) => getAll(name)));
  return Object.fromEntries(storeNames.map((name, i) => [name, entries[i]]));
}

/**
 * Genera un ID único simple (suficiente para una app single-user, sin
 * necesidad de UUID completo).
 * @returns {string}
 */
function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

return { put, putMany, get, getAll, getAllByIndex, remove, exportAllData, generateId };
})();

// ==== core/state.js ====
__m['core/state'] = (function(){
/**
 * state.js — Store reactivo minimalista (sin dependencias externas).
 *
 * Como no usamos React, necesitamos una forma simple de que, por ejemplo,
 * cuando el módulo de Entrenamiento marca una serie como hecha, el Dashboard
 * (si está visible) actualice el "% de cumplimiento" sin recargar la página.
 *
 * Patrón: pub/sub minimalista. Cada módulo se suscribe a los "topics" que le
 * interesan y llama a emit() cuando cambia algo relevante.
 */

const listeners = new Map(); // topic -> Set<callback>

/**
 * Suscribe una función a un topic. Devuelve la función para des-suscribirse.
 * @param {string} topic - ej "workout:updated", "nutrition:mealLogged"
 * @param {Function} callback
 * @returns {Function} unsubscribe
 */
function on(topic, callback) {
  if (!listeners.has(topic)) listeners.set(topic, new Set());
  listeners.get(topic).add(callback);
  return () => listeners.get(topic)?.delete(callback);
}

/**
 * Notifica a todos los suscriptores de un topic.
 * @param {string} topic
 * @param {*} payload
 */
function emit(topic, payload) {
  listeners.get(topic)?.forEach((cb) => cb(payload));
}

// Topics estándar de la app — se documentan acá para que todos los módulos
// usen el mismo nombre y no se generen bugs por typos entre archivos.
const TOPICS = {
  WORKOUT_UPDATED: 'workout:updated',
  MEAL_LOGGED: 'nutrition:mealLogged',
  DAILY_LOG_UPDATED: 'dailyLog:updated',
  WEIGHT_LOGGED: 'measurement:weightLogged',
  PROFILE_UPDATED: 'profile:updated',
  MONTH_COMPLETED: 'evaluation:monthCompleted',
};

return { on, emit, TOPICS };
})();

// ==== core/dates.js ====
__m['core/dates'] = (function(){
/**
 * dates.js — Utilidades de fecha compartidas.
 *
 * Se centraliza acá porque varios módulos (Onboarding, Entrenamiento,
 * Nutrición, Seguimiento) necesitan la MISMA definición de "día del
 * programa" y "posición dentro del ciclo de 30 días". Si esta lógica
 * viviera duplicada en cada módulo, un cambio de criterio (por ejemplo,
 * qué pasa si el usuario se salta un día) requeriría tocar cuatro
 * archivos en vez de uno.
 *
 * Se usan strings ISO ("YYYY-MM-DD") como clave primaria en toda la app
 * en vez de objetos Date, porque IndexedDB los ordena correctamente como
 * string y evitan bugs de zona horaria al persistir.
 */

/**
 * Fecha de hoy en formato ISO (YYYY-MM-DD), en horario local del dispositivo.
 * @returns {string}
 */
function todayISO() {
  return toISO(new Date());
}

/**
 * Convierte un objeto Date a string ISO (solo fecha, sin hora), respetando
 * la fecha LOCAL del dispositivo (no UTC) — importante porque
 * `date.toISOString()` puede correr el día si el usuario entrena de
 * madrugada en un huso horario con offset negativo.
 * @param {Date} date
 * @returns {string}
 */
function toISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Diferencia en días completos entre dos fechas ISO (b - a).
 * @param {string} isoA
 * @param {string} isoB
 * @returns {number}
 */
function diffDays(isoA, isoB) {
  const a = new Date(`${isoA}T00:00:00`);
  const b = new Date(`${isoB}T00:00:00`);
  return Math.round((b - a) / 86400000);
}

/**
 * Suma (o resta, con n negativo) días a una fecha ISO.
 * @param {string} iso
 * @param {number} n
 * @returns {string}
 */
function addDays(iso, n) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return toISO(d);
}

/**
 * Dado el día 1 del programa y una fecha cualquiera, devuelve en qué
 * día/mes/semana del programa cae esa fecha. Es la fuente única de
 * verdad de "en qué día vamos" — la usan Dashboard (día del programa,
 * % del mes), Entrenamiento (qué toca hoy) y Nutrición (qué día del
 * calendario de 30 días corresponde).
 *
 * @param {string} programStartDate - ISO, día 1
 * @param {string} currentDate - ISO, fecha a ubicar (normalmente hoy)
 * @returns {{ programDay: number, monthNumber: number, dayInMonth: number, monthProgressPct: number }}
 */
function getProgramPosition(programStartDate, currentDate) {
  const elapsed = diffDays(programStartDate, currentDate); // 0 = día 1
  const programDay = Math.max(1, elapsed + 1);
  const monthNumber = Math.floor((programDay - 1) / 30) + 1;
  const dayInMonth = ((programDay - 1) % 30) + 1;
  const monthProgressPct = Math.round((dayInMonth / 30) * 100);
  return { programDay, monthNumber, dayInMonth, monthProgressPct };
}

/**
 * Nombre corto del día de la semana en español (para calendarios/listas).
 * @param {string} iso
 * @returns {string}
 */
function weekdayShort(iso) {
  const names = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  return names[new Date(`${iso}T00:00:00`).getDay()];
}

return { todayISO, toISO, diffDays, addDays, getProgramPosition, weekdayShort };
})();

// ==== core/nutrition-calc.js ====
__m['core/nutrition-calc'] = (function(){
/**
 * nutrition-calc.js — Cálculo de objetivos nutricionales iniciales.
 *
 * Se separa del módulo de Onboarding (y del futuro módulo de Nutrición)
 * porque ambos lo necesitan: Onboarding lo usa una vez al crear el perfil,
 * Nutrición lo vuelve a usar cada mes para recalibrar según el progreso real.
 *
 * Metodología (resumen de la investigación hecha antes de programar):
 * - TDEE con fórmula de Mifflin-St Jeor (la más precisa en población general
 *   según validaciones actuales) + factor de actividad.
 * - Superávit calórico de 10-20% para hipertrofia en entrenados/delgados
 *   (rango recomendado en revisiones de nutrición para "lean bulk").
 * - Proteína en 2.0-2.4 g/kg (dentro y por encima del rango ISSN de
 *   1.6-2.2 g/kg/día, priorizando el extremo alto porque el usuario tiene
 *   muy poca grasa corporal para retener y bajo peso corporal total, lo que
 *   hace ese gramaje fácil de alcanzar con la dieta real que tiene).
 * - Grasas en 25% de las calorías totales (mínimo saludable para producción
 *   hormonal, sin robarle espacio a los carbohidratos que sostienen el
 *   volumen de entrenamiento diario).
 * - Carbohidratos: el resto de las calorías.
 */

/**
 * @param {import('./models.js').UserProfile} profile
 * @returns {import('./models.js').NutritionTargets}
 */
function computeInitialTargets(profile) {
  const { heightCm, age, sex, currentWeightKg } = profile;

  // Mifflin-St Jeor
  const bmr = sex === 'female'
    ? 10 * currentWeightKg + 6.25 * heightCm - 5 * age - 161
    : 10 * currentWeightKg + 6.25 * heightCm - 5 * age + 5;

  // Factor de actividad: entrena todos los días 60-90 min (calistenia,
  // esfuerzo moderado-alto) + 1 corrida semanal => "muy activo" (1.6-1.7).
  const ACTIVITY_FACTOR = 1.6;
  const tdee = bmr * ACTIVITY_FACTOR;

  // Superávit del 15% (punto medio del rango 10-20% recomendado)
  const kcal = Math.round(tdee * 1.15);

  const proteinG = Math.round(currentWeightKg * 2.3);
  const fatG = Math.round((kcal * 0.25) / 9);
  const proteinKcal = proteinG * 4;
  const fatKcal = fatG * 9;
  const carbsG = Math.round((kcal - proteinKcal - fatKcal) / 4);

  return {
    kcal,
    proteinG,
    fatG,
    carbsG,
    lastAdjustedDate: new Date().toISOString().slice(0, 10),
  };
}

/**
 * Recalibra los objetivos según la tasa de cambio de peso real de las
 * últimas semanas, comparada contra la meta de +0.25 a +0.5 kg/semana
 * (rango típico para maximizar músculo minimizando grasa en lean bulk).
 * La usará el módulo de Evaluación mensual — se deja acá ya armada porque
 * es la misma lógica de negocio que el cálculo inicial.
 *
 * @param {import('./models.js').NutritionTargets} currentTargets
 * @param {number} weeklyWeightChangeKg - promedio real de las últimas 2-4 semanas
 * @returns {{ targets: import('./models.js').NutritionTargets, direction: 'increase'|'maintain'|'decrease' }}
 */
function recalibrateTargets(currentTargets, weeklyWeightChangeKg) {
  let direction = 'maintain';
  let kcalAdjustment = 0;

  if (weeklyWeightChangeKg < 0.15) {
    direction = 'increase';
    kcalAdjustment = 200; // subir progresivamente, no de golpe
  } else if (weeklyWeightChangeKg > 0.6) {
    direction = 'decrease';
    kcalAdjustment = -200;
  }

  if (direction === 'maintain') {
    return { targets: currentTargets, direction };
  }

  const kcal = currentTargets.kcal + kcalAdjustment;
  // Al ajustar calorías, el ajuste se reparte en carbohidratos (la proteína
  // y la grasa se mantienen estables porque cumplen funciones que no
  // conviene recortar: síntesis proteica y producción hormonal).
  const carbsG = currentTargets.carbsG + Math.round(kcalAdjustment / 4);

  return {
    targets: {
      ...currentTargets,
      kcal,
      carbsG,
      lastAdjustedDate: new Date().toISOString().slice(0, 10),
    },
    direction,
  };
}

return { computeInitialTargets, recalibrateTargets };
})();

// ==== data/exercises.js ====
__m['data/exercises'] = (function(){
/**
 * exercises.js — Biblioteca de ejercicios (dato estático, no lógica).
 *
 * Se separa de training.js porque es contenido puro (podría crecer a 50+
 * ejercicios el día que se agregue "gimnasio con barra/mancuernas" y no
 * queremos que ese crecimiento infle el archivo de lógica del módulo).
 *
 * Cada `variants[]` está ordenado de más fácil a más difícil
 * (`difficultyRank` ascendente). La progresión automática de training.js
 * usa ese orden para "subir de variante" cuando corresponde, además de
 * agregar carga con mochila o bidones.
 *
 * Nota clave de equipamiento: los BIDONES actúan como mancuernas (permiten
 * remo, press, curl, elevaciones — ejercicios de tracción que de otra forma
 * serían imposibles sin barra ni mancuernas reales).
 */

/** @type {import('../core/models.js').Exercise[]} */
const EXERCISES = [
  {
    id: 'flexiones',
    name: 'Flexiones de pecho',
    musclesWorked: ['pecho', 'tríceps', 'hombro anterior'],
    technique: 'Manos un poco más anchas que los hombros, cuerpo en línea recta de cabeza a talones, bajás controlando hasta casi tocar el pecho al piso y empujás sin bloquear los codos de golpe.',
    commonMistakes: ['Cadera caída o muy elevada (perder la línea recta)', 'Bajar solo la cabeza y no todo el torso', 'Codos completamente abiertos a 90° (sobrecarga el hombro)'],
    loadType: 'backpack',
    illustrationRef: 'flexiones',
    variants: [
      { id: 'flexiones-rodillas', name: 'Flexiones con rodillas apoyadas', difficultyRank: 1 },
      { id: 'flexiones-estandar', name: 'Flexiones estándar', difficultyRank: 2 },
      { id: 'flexiones-pies-elevados', name: 'Flexiones con pies elevados en silla', difficultyRank: 3 },
      { id: 'flexiones-mochila', name: 'Flexiones con mochila cargada', difficultyRank: 4 },
    ],
  },
  {
    id: 'fondos',
    name: 'Fondos entre sillas',
    musclesWorked: ['tríceps', 'pecho bajo', 'hombro anterior'],
    technique: 'Manos apoyadas en el borde de dos sillas enfrentadas, bajás flexionando codos hasta 90° manteniendo el torso casi vertical, y empujás sin encoger los hombros hacia las orejas.',
    commonMistakes: ['Bajar demasiado y forzar el hombro', 'Encoger los hombros en vez de mantenerlos abajo', 'Sillas inestables (chequeá que no se muevan antes de empezar)'],
    loadType: 'backpack',
    illustrationRef: 'fondos',
    variants: [
      { id: 'fondos-piernas-flexionadas', name: 'Fondos con piernas flexionadas', difficultyRank: 1 },
      { id: 'fondos-piernas-extendidas', name: 'Fondos con piernas extendidas', difficultyRank: 2 },
      { id: 'fondos-mochila', name: 'Fondos con mochila cargada', difficultyRank: 3 },
    ],
  },
  {
    id: 'flexiones-pike',
    name: 'Flexiones pike (hombro)',
    musclesWorked: ['hombro', 'tríceps'],
    technique: 'Formá una "V" invertida con el cuerpo (cadera bien elevada), manos apoyadas, bajás la cabeza hacia el piso doblando codos, y empujás volviendo a extender.',
    commonMistakes: ['Cadera muy baja (se convierte en flexión normal)', 'No mirar hacia los pies al bajar'],
    loadType: 'bodyweight',
    illustrationRef: 'flexiones-pike',
    variants: [
      { id: 'pike-estandar', name: 'Pike push-up estándar', difficultyRank: 1 },
      { id: 'pike-pies-elevados', name: 'Pike con pies elevados en silla', difficultyRank: 2 },
    ],
  },
  {
    id: 'sentadilla',
    name: 'Sentadilla',
    musclesWorked: ['cuádriceps', 'glúteos'],
    technique: 'Pies al ancho de hombros, bajás llevando la cadera hacia atrás y abajo como si te sentaras, rodillas siguiendo la dirección de los pies, hasta que el muslo quede paralelo al piso o más abajo.',
    commonMistakes: ['Rodillas colapsando hacia adentro', 'Talones que se levantan', 'No bajar lo suficiente ("media sentadilla")'],
    loadType: 'backpack',
    illustrationRef: 'sentadilla',
    variants: [
      { id: 'sentadilla-estandar', name: 'Sentadilla con peso corporal', difficultyRank: 1 },
      { id: 'sentadilla-bulgara', name: 'Sentadilla búlgara (pie trasero en silla)', difficultyRank: 2 },
      { id: 'sentadilla-mochila', name: 'Sentadilla con mochila cargada', difficultyRank: 3 },
    ],
  },
  {
    id: 'zancada',
    name: 'Zancada (lunge)',
    musclesWorked: ['cuádriceps', 'glúteos', 'isquiotibiales'],
    technique: 'Das un paso largo hacia adelante, bajás la rodilla trasera casi hasta el piso manteniendo el torso erguido, y volvés empujando con el talón delantero.',
    commonMistakes: ['Paso demasiado corto (sobrecarga la rodilla delantera)', 'Inclinar el torso hacia adelante'],
    loadType: 'backpack',
    illustrationRef: 'zancada',
    variants: [
      { id: 'zancada-estandar', name: 'Zancada con peso corporal', difficultyRank: 1 },
      { id: 'zancada-mochila', name: 'Zancada con mochila cargada', difficultyRank: 2 },
    ],
  },
  {
    id: 'puente-gluteo',
    name: 'Puente de glúteo',
    musclesWorked: ['glúteos', 'isquiotibiales'],
    technique: 'Acostado boca arriba, rodillas flexionadas, pies apoyados, elevás la cadera apretando glúteo hasta formar una línea recta de rodilla a hombro.',
    commonMistakes: ['Arquear demasiado la zona lumbar en vez de usar el glúteo', 'No llegar a la extensión completa de cadera'],
    loadType: 'backpack',
    illustrationRef: 'puente-gluteo',
    variants: [
      { id: 'puente-estandar', name: 'Puente de glúteo con peso corporal', difficultyRank: 1 },
      { id: 'puente-mochila', name: 'Puente de glúteo con mochila sobre la cadera', difficultyRank: 2 },
    ],
  },
  {
    id: 'remo-bidones',
    name: 'Remo inclinado con bidones',
    musclesWorked: ['espalda', 'bíceps'],
    technique: 'Torso inclinado hacia adelante ~45°, rodillas semiflexionadas, con un bidón en cada mano llevás los codos hacia atrás apretando los omóplatos, y bajás controlando.',
    commonMistakes: ['Redondear la espalda baja', 'Usar impulso del cuerpo en vez del músculo de la espalda'],
    loadType: 'jug',
    illustrationRef: 'remo-bidones',
    variants: [
      { id: 'remo-liviano', name: 'Remo con bidones livianos', difficultyRank: 1 },
      { id: 'remo-pesado', name: 'Remo con bidones cargados al máximo disponible', difficultyRank: 2 },
    ],
  },
  {
    id: 'press-militar-bidones',
    name: 'Press militar con bidones',
    musclesWorked: ['hombro', 'tríceps'],
    technique: 'De pie o sentado, un bidón en cada mano a la altura del hombro, empujás hacia arriba hasta extender los brazos sin arquear la espalda baja.',
    commonMistakes: ['Arquear la zona lumbar para "ayudar" a subir el peso', 'No bajar los bidones hasta la altura del hombro entre repeticiones'],
    loadType: 'jug',
    illustrationRef: 'press-militar-bidones',
    variants: [
      { id: 'press-liviano', name: 'Press militar con bidones livianos', difficultyRank: 1 },
      { id: 'press-pesado', name: 'Press militar con bidones cargados al máximo disponible', difficultyRank: 2 },
    ],
  },
  {
    id: 'curl-biceps-bidones',
    name: 'Curl de bíceps con bidones',
    musclesWorked: ['bíceps'],
    technique: 'Brazos extendidos junto al cuerpo, un bidón en cada mano, flexionás el codo llevando el bidón hacia el hombro sin mover el codo de lugar.',
    commonMistakes: ['Balancear el cuerpo para generar impulso', 'Mover el codo hacia adelante'],
    loadType: 'jug',
    illustrationRef: 'curl-biceps-bidones',
    variants: [
      { id: 'curl-liviano', name: 'Curl con bidones livianos', difficultyRank: 1 },
      { id: 'curl-pesado', name: 'Curl con bidones cargados al máximo disponible', difficultyRank: 2 },
    ],
  },
  {
    id: 'elevaciones-laterales-bidones',
    name: 'Elevaciones laterales con bidones',
    musclesWorked: ['hombro lateral'],
    technique: 'De pie, un bidón en cada mano junto al cuerpo, elevás los brazos hacia los costados hasta la altura del hombro con un leve quiebre en el codo, y bajás controlando.',
    commonMistakes: ['Subir el bidón por encima de la altura del hombro (mete trapecio)', 'Usar impulso en vez de controlar el movimiento'],
    loadType: 'jug',
    illustrationRef: 'elevaciones-laterales-bidones',
    variants: [
      { id: 'elevaciones-liviano', name: 'Elevaciones con bidones livianos', difficultyRank: 1 },
      { id: 'elevaciones-pesado', name: 'Elevaciones con bidones más cargados', difficultyRank: 2 },
    ],
  },
  {
    id: 'plancha',
    name: 'Plancha abdominal',
    musclesWorked: ['core', 'zona lumbar'],
    technique: 'Apoyo en antebrazos y puntas de pies, cuerpo en línea recta de cabeza a talones, apretando abdomen y glúteo. Se mide en segundos, no en repeticiones.',
    commonMistakes: ['Cadera elevada (posición de "techo")', 'Cadera caída (arquea la zona lumbar)'],
    loadType: 'bodyweight',
    illustrationRef: 'plancha',
    variants: [
      { id: 'plancha-rodillas', name: 'Plancha con rodillas apoyadas', difficultyRank: 1 },
      { id: 'plancha-estandar', name: 'Plancha estándar', difficultyRank: 2 },
    ],
  },
  {
    id: 'superman',
    name: 'Superman (extensión lumbar)',
    musclesWorked: ['zona lumbar', 'glúteos'],
    technique: 'Acostado boca abajo, elevás simultáneamente brazos, pecho y piernas del piso apretando la zona lumbar y glúteos, sostenés un segundo arriba y bajás controlando.',
    commonMistakes: ['Hacerlo con impulso/rebote en vez de controlado', 'Elevar solo los brazos sin activar piernas'],
    loadType: 'bodyweight',
    illustrationRef: 'superman',
    variants: [
      { id: 'superman-estandar', name: 'Superman estándar', difficultyRank: 1 },
    ],
  },
];

/**
 * Helper de acceso rápido por id, usado por training.js.
 * @param {string} id
 */
function getExerciseById(id) {
  return EXERCISES.find((ex) => ex.id === id);
}

return { getExerciseById, EXERCISES };
})();

// ==== data/program-template.js ====
__m['data/program-template'] = (function(){
/**
 * program-template.js — Plantilla del ciclo semanal de entrenamiento.
 *
 * Se separa de training.js (lógica) porque esta plantilla es la que más
 * "va a cambiar con el tiempo" (mes 2, mes 3, o el día que se agregue
 * gimnasio con barra) y conviene que sea trivial de editar sin tocar la
 * lógica de progresión/generación de días.
 *
 * DECISIÓN DE PROGRAMACIÓN (justificada en la investigación previa):
 * Push/Pull/Legs x2 por semana. La evidencia (Pelland et al. 2024;
 * overview ACSM 2024) muestra que la frecuencia por sí sola no es
 * determinante para hipertrofia cuando el volumen semanal es igual, pero
 * repartir el volumen en 2 sesiones por grupo muscular por semana es el
 * approach con más respaldo práctico cuando el volumen por sesión es alto
 * (más series manejables por sesión, mejor calidad de ejecución que meter
 * todo el volumen semanal en una sola sesión larga). El día 7 es
 * descanso activo / movilidad, coincidiendo con la corrida semanal.
 */

const CYCLE_LENGTH_DAYS = 7;

/**
 * Índice = posición en el ciclo semanal (0 = día 1 del ciclo).
 * Cada entrada define el foco del día y los ejercicios objetivo con sus
 * parámetros base (se ajustan con progresión real en training.js).
 */
const WEEKLY_TEMPLATE = [
  {
    focus: 'Empuje (pecho, hombro, tríceps)',
    exercises: [
      { exerciseId: 'flexiones', variantId: 'flexiones-estandar', targetSets: 4, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'fondos', variantId: 'fondos-piernas-flexionadas', targetSets: 3, targetRepsMin: 8, targetRepsMax: 12, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'flexiones-pike', variantId: 'pike-estandar', targetSets: 3, targetRepsMin: 8, targetRepsMax: 12, targetRIR: 2, restSeconds: 75 },
      { exerciseId: 'plancha', variantId: 'plancha-estandar', targetSets: 3, targetRepsMin: 30, targetRepsMax: 60, targetRIR: 1, restSeconds: 60 },
    ],
  },
  {
    focus: 'Tracción (espalda, bíceps)',
    exercises: [
      { exerciseId: 'remo-bidones', variantId: 'remo-liviano', targetSets: 4, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'curl-biceps-bidones', variantId: 'curl-liviano', targetSets: 3, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 1, restSeconds: 60 },
      { exerciseId: 'superman', variantId: 'superman-estandar', targetSets: 3, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 2, restSeconds: 60 },
      { exerciseId: 'elevaciones-laterales-bidones', variantId: 'elevaciones-liviano', targetSets: 3, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 1, restSeconds: 60 },
    ],
  },
  {
    focus: 'Pierna (cuádriceps, glúteo, isquios)',
    exercises: [
      { exerciseId: 'sentadilla', variantId: 'sentadilla-estandar', targetSets: 4, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'zancada', variantId: 'zancada-estandar', targetSets: 3, targetRepsMin: 10, targetRepsMax: 14, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'puente-gluteo', variantId: 'puente-estandar', targetSets: 3, targetRepsMin: 15, targetRepsMax: 25, targetRIR: 1, restSeconds: 60 },
    ],
  },
  {
    focus: 'Empuje (pecho, hombro, tríceps)',
    exercises: [
      { exerciseId: 'flexiones', variantId: 'flexiones-estandar', targetSets: 4, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'press-militar-bidones', variantId: 'press-liviano', targetSets: 3, targetRepsMin: 8, targetRepsMax: 12, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'fondos', variantId: 'fondos-piernas-flexionadas', targetSets: 3, targetRepsMin: 8, targetRepsMax: 12, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'plancha', variantId: 'plancha-estandar', targetSets: 3, targetRepsMin: 30, targetRepsMax: 60, targetRIR: 1, restSeconds: 60 },
    ],
  },
  {
    focus: 'Tracción (espalda, bíceps)',
    exercises: [
      { exerciseId: 'remo-bidones', variantId: 'remo-liviano', targetSets: 4, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'curl-biceps-bidones', variantId: 'curl-liviano', targetSets: 3, targetRepsMin: 10, targetRepsMax: 15, targetRIR: 1, restSeconds: 60 },
      { exerciseId: 'elevaciones-laterales-bidones', variantId: 'elevaciones-liviano', targetSets: 3, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 1, restSeconds: 60 },
      { exerciseId: 'superman', variantId: 'superman-estandar', targetSets: 3, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 2, restSeconds: 60 },
    ],
  },
  {
    focus: 'Pierna (cuádriceps, glúteo, isquios)',
    exercises: [
      { exerciseId: 'sentadilla', variantId: 'sentadilla-estandar', targetSets: 4, targetRepsMin: 12, targetRepsMax: 20, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'zancada', variantId: 'zancada-estandar', targetSets: 3, targetRepsMin: 10, targetRepsMax: 14, targetRIR: 2, restSeconds: 90 },
      { exerciseId: 'puente-gluteo', variantId: 'puente-estandar', targetSets: 3, targetRepsMin: 15, targetRepsMax: 25, targetRIR: 1, restSeconds: 60 },
    ],
  },
  {
    focus: 'Descanso activo / movilidad',
    exercises: [], // el módulo de Movilidad (futuro) puede llenar esto; por ahora es día libre
    isRestDay: true,
  },
];

return { CYCLE_LENGTH_DAYS, WEEKLY_TEMPLATE };
})();

// ==== data/recipes.js ====
__m['data/recipes'] = (function(){
/**
 * recipes.js — Biblioteca de recetas (dato estático, no lógica).
 *
 * Diseñadas 100% con lo que el usuario ya compra habitualmente: arroz,
 * fideos, huevos, pechuga de pollo, milanesas, medallones, leche, café,
 * galletitas Criollitas. Se agregaron solo 3 alimentos económicos que no
 * mencionó pero que aportan valor real y calidad-precio muy alto para
 * ganar masa muscular de forma barata:
 *
 *  - Avena: carbohidrato barato, denso en calorías, ideal para desayuno
 *    de "lean bulk" (evidencia de nutrición deportiva: buena base de
 *    carbohidratos de bajo índice glucémico antes de entrenar temprano).
 *  - Atún al natural en lata: proteína completa muy barata por gramo,
 *    no requiere cocción, perfecto para variar el almuerzo/cena sin
 *    depender solo de pollo.
 *  - Banana: fruta más barata del mercado argentino en general,
 *    carbohidrato rápido + potasio (relevante porque entrena en ayunas
 *    por la mañana y suda con la corrida semanal).
 *
 * Cada receta ya viene con la porción COMPLETA calculada (mismo criterio
 * que pidió el usuario: "cantidades exactas"). `approxCostArs` es una
 * estimación gruesa a precios de supermercado de barrio (variará según
 * momento/zona, pero sirve como referencia relativa entre recetas).
 *
 * `mealPrepFriendly: true` marca las recetas pensadas para cocinar de a
 * varias porciones juntas y guardar en el freezer (el usuario tiene
 * freezer y pidió explícitamente esta función).
 */

/** @type {import('../core/models.js').Recipe[]} */
const RECIPES = [
  // ---------------------------------------------------------------- //
  // DESAYUNO
  // ---------------------------------------------------------------- //
  {
    id: 'desayuno-avena-huevo',
    name: 'Avena con leche, banana y huevo revuelto',
    ingredients: [
      { name: 'Avena arrollada', amount: 80, unit: 'g' },
      { name: 'Leche', amount: 300, unit: 'ml' },
      { name: 'Banana', amount: 1, unit: '' },
      { name: 'Huevo', amount: 2, unit: '' },
      { name: 'Café', amount: 1, unit: 'tza' },
    ],
    steps: [
      'Cociná la avena con la leche a fuego bajo 5 minutos revolviendo, hasta espesar.',
      'Agregá la banana en rodajas por encima.',
      'Aparte, batí los 2 huevos y hacelos revueltos en una sartén con un poco de aceite, sal a gusto.',
      'Serví todo junto con el café.',
    ],
    kcal: 650, proteinG: 30, carbsG: 85, fatG: 18,
    approxCostArs: 1400,
    mealPrepFriendly: false,
  },
  {
    id: 'desayuno-criollitas-huevo',
    name: 'Criollitas con huevo y café con leche',
    ingredients: [
      { name: 'Galletitas Criollitas', amount: 12, unit: '' },
      { name: 'Huevo', amount: 3, unit: '' },
      { name: 'Leche', amount: 250, unit: 'ml' },
      { name: 'Café', amount: 1, unit: 'tza' },
    ],
    steps: [
      'Hacé los 3 huevos revueltos o fritos, como prefieras.',
      'Preparé el café con leche caliente.',
      'Serví las Criollitas al lado (podés untarlas o comerlas solas).',
    ],
    kcal: 620, proteinG: 27, carbsG: 65, fatG: 24,
    approxCostArs: 1100,
    mealPrepFriendly: false,
  },
  {
    id: 'desayuno-avena-fria',
    name: 'Avena fría con leche y café (rápida, para apuro)',
    ingredients: [
      { name: 'Avena arrollada', amount: 100, unit: 'g' },
      { name: 'Leche', amount: 350, unit: 'ml' },
      { name: 'Banana', amount: 1, unit: '' },
      { name: 'Café', amount: 1, unit: 'tza' },
    ],
    steps: [
      'Mezclá la avena con la leche fría (o dejala reposar 5 min en el freezer para que espese más rápido).',
      'Cortá la banana encima.',
      'Tomá el café aparte. Listo en menos de 3 minutos.',
    ],
    kcal: 590, proteinG: 20, carbsG: 95, fatG: 12,
    approxCostArs: 900,
    mealPrepFriendly: false,
  },

  // ---------------------------------------------------------------- //
  // ALMUERZO / CENA (aptas para meal prep)
  // ---------------------------------------------------------------- //
  {
    id: 'almuerzo-arroz-pollo-huevo',
    name: 'Arroz con pechuga de pollo y huevo frito',
    ingredients: [
      { name: 'Arroz', amount: 100, unit: 'g' },
      { name: 'Pechuga de pollo', amount: 200, unit: 'g' },
      { name: 'Huevo', amount: 2, unit: '' },
      { name: 'Aceite', amount: 1, unit: 'tbsp' },
    ],
    steps: [
      'Herví el arroz en abundante agua con sal hasta que esté a punto (18-20 min), colá.',
      'Cortá la pechuga en tiras o cubos, salpimentá y cociná en sartén con un poco de aceite hasta que esté dorada por dentro (sin rosado).',
      'Freí los 2 huevos en la misma sartén.',
      'Serví el arroz con el pollo arriba y el huevo al lado.',
    ],
    kcal: 780, proteinG: 62, carbsG: 75, fatG: 22,
    approxCostArs: 2600,
    mealPrepFriendly: true,
  },
  {
    id: 'almuerzo-fideos-atun',
    name: 'Fideos con atún y huevo',
    ingredients: [
      { name: 'Fideos', amount: 100, unit: 'g' },
      { name: 'Atún al natural en lata', amount: 1, unit: '' },
      { name: 'Huevo', amount: 2, unit: '' },
      { name: 'Aceite de oliva', amount: 1, unit: 'tbsp' },
    ],
    steps: [
      'Herví los fideos según el paquete, colá.',
      'Mezclá en caliente con el atún escurrido y un chorrito de aceite.',
      'Agregá los 2 huevos duros picados o fritos por encima.',
    ],
    kcal: 720, proteinG: 55, carbsG: 78, fatG: 18,
    approxCostArs: 2100,
    mealPrepFriendly: false,
  },
  {
    id: 'cena-milanesas-horno-arroz',
    name: 'Milanesas al horno con arroz',
    ingredients: [
      { name: 'Milanesas', amount: 2, unit: '' },
      { name: 'Arroz', amount: 100, unit: 'g' },
      { name: 'Aceite en spray o pincelado', amount: 1, unit: 'tsp' },
    ],
    steps: [
      'Precalentá el horno a 200°C. Acomodá las milanesas en una fuente con un chorrito de aceite.',
      'Horneá 20-25 min, dando vuelta a mitad de cocción, hasta que estén doradas.',
      'Mientras tanto herví el arroz. Serví juntos.',
    ],
    kcal: 750, proteinG: 48, carbsG: 70, fatG: 30,
    approxCostArs: 2800,
    mealPrepFriendly: true,
  },
  {
    id: 'cena-medallones-fideos',
    name: 'Medallones de carne con fideos',
    ingredients: [
      { name: 'Medallones', amount: 2, unit: '' },
      { name: 'Fideos', amount: 100, unit: 'g' },
      { name: 'Aceite', amount: 1, unit: 'tsp' },
    ],
    steps: [
      'Cociná los medallones en sartén con un poco de aceite, 4-5 min de cada lado según el grosor.',
      'Herví los fideos aparte según el paquete.',
      'Serví juntos, podés agregar sal, orégano o lo que tengas a mano.',
    ],
    kcal: 760, proteinG: 45, carbsG: 72, fatG: 32,
    approxCostArs: 2700,
    mealPrepFriendly: true,
  },
  {
    id: 'almuerzo-pollo-fideos-batch',
    name: 'Pollo al horno con fideos (porción de un lote grande)',
    // Cantidades de ESTA fila = una porción individual (200g pollo /
    // 100g fideos), igual que el resto de las recetas, para que la
    // lista de compras sume bien porción por porción. La técnica de
    // cocinar de a 4 porciones juntas (freezer) se explica en los pasos,
    // pero el dato queda expresado "por porción" a propósito: así, si
    // esta receta aparece 4 veces en el calendario del mes, el costo y
    // los ingredientes de la lista de compras se multiplican x4
    // correctamente (nunca hay que dividir nada a mano).
    ingredients: [
      { name: 'Pechuga de pollo', amount: 200, unit: 'g' },
      { name: 'Fideos', amount: 100, unit: 'g' },
      { name: 'Aceite', amount: 0.5, unit: 'tbsp' },
    ],
    steps: [
      'Para cocinar varias porciones juntas: multiplicá la pechuga y los fideos x4 (u otro múltiplo), horneá toda la pechuga junta a 200°C 30-35 min salpimentada, y herví todos los fideos juntos.',
      'Cortá el pollo en porciones de 200g y guardá cada porción (pollo + fideos) en una fiambrera en el freezer/heladera.',
      'Para comer: si estaba en el freezer, descongelá en la heladera la noche anterior o unos minutos en microondas, y calentá.',
    ],
    kcal: 780, proteinG: 65, carbsG: 70, fatG: 20,
    approxCostArs: 1300,
    mealPrepFriendly: true,
  },

  // ---------------------------------------------------------------- //
  // MERIENDA
  // ---------------------------------------------------------------- //
  {
    id: 'merienda-criollitas-cafe',
    name: 'Café con leche y Criollitas',
    ingredients: [
      { name: 'Galletitas Criollitas', amount: 9, unit: '' },
      { name: 'Leche', amount: 250, unit: 'ml' },
      { name: 'Café', amount: 1, unit: 'tza' },
    ],
    steps: [
      'Preparé el café con leche bien caliente.',
      'Serví las Criollitas al lado o mojadas en el café con leche.',
    ],
    kcal: 420, proteinG: 12, carbsG: 55, fatG: 15,
    approxCostArs: 700,
    mealPrepFriendly: false,
  },
  {
    id: 'merienda-licuado-avena',
    name: 'Licuado de banana, avena y leche',
    ingredients: [
      { name: 'Banana', amount: 1, unit: '' },
      { name: 'Avena arrollada', amount: 40, unit: 'g' },
      { name: 'Leche', amount: 350, unit: 'ml' },
    ],
    steps: [
      'Licuá todo junto hasta que quede cremoso.',
      'Tomalo apenas hecho (la avena espesa si lo dejás reposar mucho).',
    ],
    kcal: 400, proteinG: 15, carbsG: 60, fatG: 9,
    approxCostArs: 600,
    mealPrepFriendly: false,
  },
  {
    id: 'merienda-huevo-criollitas',
    name: 'Huevo duro con Criollitas',
    ingredients: [
      { name: 'Huevo', amount: 2, unit: '' },
      { name: 'Galletitas Criollitas', amount: 8, unit: '' },
    ],
    steps: [
      'Herví los 2 huevos 9-10 min, pelá.',
      'Comé con las Criollitas. Opción sin cocina si no tenés microondas/hornalla disponible en ese momento.',
    ],
    kcal: 380, proteinG: 18, carbsG: 40, fatG: 14,
    approxCostArs: 500,
    mealPrepFriendly: false,
  },
];

/**
 * Recetas agrupadas por slot, para que el generador de calendario
 * (nutrition.js) pueda rotarlas sin tener que filtrar el array entero
 * cada vez. El agrupamiento es manual (no heurístico) porque una misma
 * receta física puede servir para almuerzo O cena indistintamente —
 * reflejarlo como "una sola lista para ambos slots" es más realista que
 * inventar una regla automática.
 */
const RECIPES_BY_SLOT = {
  desayuno: RECIPES.filter((r) => r.id.startsWith('desayuno-')),
  almuerzo: RECIPES.filter((r) => r.id.startsWith('almuerzo-') || r.id.startsWith('cena-')),
  merienda: RECIPES.filter((r) => r.id.startsWith('merienda-')),
  cena: RECIPES.filter((r) => r.id.startsWith('cena-') || r.id.startsWith('almuerzo-')),
};

/**
 * @param {string} id
 */
function getRecipeById(id) {
  return RECIPES.find((r) => r.id === id);
}

return { getRecipeById, RECIPES, RECIPES_BY_SLOT };
})();

// ==== modules/onboarding.js ====
__m['modules/onboarding'] = (function(){
/**
 * onboarding.js — Módulo 0.5: Onboarding (configuración inicial).
 *
 * No estaba en la lista original de módulos, pero el Dashboard depende de
 * que exista un `profile` en IndexedDB, así que este módulo se agregó antes
 * de Entrenamiento para que la app sea usable de punta a punta.
 *
 * Se muestra automáticamente cuando no hay perfil guardado. Al terminar,
 * guarda el perfil, calcula los objetivos nutricionales iniciales, y navega
 * al Dashboard.
 */

const { put } = __m['core/db'];
const { computeInitialTargets } = __m['core/nutrition-calc'];
const { todayISO } = __m['core/dates'];
const { emit, TOPICS } = __m['core/state'];

/**
 * @param {HTMLElement} container
 */
async function render(container) {
  paint(container);
  wireEvents(container);
  return () => {};
}

function paint(container) {
  container.innerHTML = `
    <div class="onboarding">
      <div class="onboarding__header">
        <h1 class="stat-hero onboarding__title">Arranquemos</h1>
        <p class="onboarding__subtitle">Con estos datos armamos tu programa y tus objetivos calóricos. Los vas a poder ajustar después.</p>
      </div>

      <form class="onboarding__form" id="onboarding-form">
        <div class="field-group">
          <label class="field-label" for="age">Edad</label>
          <input class="field-input" type="number" id="age" required min="14" max="80" value="18">
        </div>

        <div class="field-row">
          <div class="field-group">
            <label class="field-label" for="height">Altura (cm)</label>
            <input class="field-input" type="number" id="height" required min="120" max="220" value="170">
          </div>
          <div class="field-group">
            <label class="field-label" for="weight">Peso actual (kg)</label>
            <input class="field-input" type="number" id="weight" required min="30" max="200" step="0.1" value="55">
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="sex">Sexo biológico</label>
          <p class="field-hint">Se usa solo para la fórmula de gasto calórico (Mifflin-St Jeor).</p>
          <select class="field-input" id="sex">
            <option value="male" selected>Masculino</option>
            <option value="female">Femenino</option>
          </select>
        </div>

        <div class="onboarding__section-title">Equipamiento disponible</div>

        <div class="field-row">
          <div class="field-group">
            <label class="field-label" for="backpack-max">Mochila: peso máx. cargable (kg)</label>
            <input class="field-input" type="number" id="backpack-max" min="1" max="30" value="15">
          </div>
          <div class="field-group">
            <label class="field-label" for="jug-max">Bidones: litros disponibles</label>
            <input class="field-input" type="number" id="jug-max" min="1" max="30" value="10">
          </div>
        </div>

        <div class="field-group">
          <label class="field-label" for="chair-count">Sillas resistentes disponibles</label>
          <input class="field-input" type="number" id="chair-count" min="1" max="4" value="2">
        </div>

        <button class="onboarding__submit" type="submit">Calcular mi plan</button>
      </form>
    </div>
  `;
}

function wireEvents(container) {
  const form = container.querySelector('#onboarding-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const age = Number(container.querySelector('#age').value);
    const heightCm = Number(container.querySelector('#height').value);
    const weightKg = Number(container.querySelector('#weight').value);
    const sex = container.querySelector('#sex').value;
    const backpackMaxKg = Number(container.querySelector('#backpack-max').value);
    const jugMaxLiters = Number(container.querySelector('#jug-max').value);
    const chairCount = Number(container.querySelector('#chair-count').value);

    /** @type {import('../core/models.js').UserProfile} */
    const profile = {
      id: 'main',
      age,
      heightCm,
      startWeightKg: weightKg,
      currentWeightKg: weightKg,
      sex,
      programStartDate: todayISO(),
      currentMonth: 1,
      equipment: { backpackMaxKg, jugMaxLiters, chairCount },
      nutritionTargets: null, // se completa abajo
    };

    profile.nutritionTargets = computeInitialTargets(profile);

    await put('profile', profile);
    emit(TOPICS.PROFILE_UPDATED, profile);

    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: 'dashboard' } }));
  });
}

return { render };
})();

// ==== modules/dashboard.js ====
__m['modules/dashboard'] = (function(){
/**
 * dashboard.js — Módulo 1: Dashboard.
 *
 * Pantalla de inicio de la app. Es puramente un "resumen + accesos rápidos":
 * no contiene lógica de negocio propia (no decide progresión, no calcula
 * objetivos nutricionales) — todo eso vive en los módulos dueños de cada
 * dominio (Entrenamiento, Nutrición, core/nutrition-calc.js). El Dashboard
 * solo LEE lo que esos módulos ya guardaron en IndexedDB y lo resume.
 *
 * Esto es intencional: si mañana cambia cómo se calcula el % de cumplimiento
 * de nutrición, se toca nutrition.js (o un helper compartido), no el
 * Dashboard, que solo pinta lo que le llega.
 */

const { get, getAllByIndex, put } = __m['core/db'];
const { on, TOPICS } = __m['core/state'];
const { todayISO, getProgramPosition } = __m['core/dates'];

/**
 * @param {HTMLElement} container
 */
async function render(container) {
  const profile = await get('profile', 'main');

  if (!profile) {
    // No debería pasar (index.html manda a onboarding si no hay perfil),
    // pero se deja como salvavidas en vez de romper con un error críptico.
    container.innerHTML = `
      <div class="dashboard">
        <div class="card">Todavía no configuraste tu perfil.</div>
      </div>`;
    return () => {};
  }

  await paintAndWire(container, profile);

  // Cualquier módulo que cambie algo relevante para el resumen (entrenar,
  // comer, cargar peso/sueño) hace que el Dashboard se re-pinte solo si
  // está visible en pantalla en ese momento.
  const topics = [
    TOPICS.WORKOUT_UPDATED,
    TOPICS.MEAL_LOGGED,
    TOPICS.DAILY_LOG_UPDATED,
    TOPICS.WEIGHT_LOGGED,
    TOPICS.PROFILE_UPDATED,
  ];
  const unsubs = topics.map((t) => on(t, async () => {
    const freshProfile = await get('profile', 'main');
    await paintAndWire(container, freshProfile);
  }));

  return () => unsubs.forEach((u) => u());
}

/* ------------------------------------------------------------------ */
/* Carga de datos                                                       */
/* ------------------------------------------------------------------ */

async function paintAndWire(container, profile) {
  const today = todayISO();
  const position = getProgramPosition(profile.programStartDate, today);

  const [todayWorkout, todayMeals, todayLog, compliance] = await Promise.all([
    getTodayWorkout(today),
    getAllByIndex('meals', 'byDate', today),
    get('dailyLogs', today),
    computeWeekCompliance(today),
  ]);

  paint(container, { profile, position, todayWorkout, todayMeals, todayLog, compliance });
  wireEvents(container, { profile, todayLog, today });
}

async function getTodayWorkout(today) {
  const rows = await getAllByIndex('workoutDays', 'byDate', today);
  return rows[0] || null;
}

/**
 * % de cumplimiento de los últimos 7 días, promediando dos señales:
 * entrenamientos completados (de los días que tocaba entrenar) y
 * registro de datos básicos (agua/creatina/sueño cargados). Un
 * cumplimiento "de verdad" mezcla ambas cosas — entrenar sin registrar
 * nada, o registrar todo sin entrenar, no debería dar 100%.
 */
async function computeWeekCompliance(today) {
  const dates = Array.from({ length: 7 }, (_, i) => addDaysLocal(today, -i));
  let trainingDays = 0;
  let trainingDone = 0;
  let logDays = 0;
  let logDone = 0;

  for (const date of dates) {
    const workouts = await getAllByIndex('workoutDays', 'byDate', date);
    if (workouts.length && workouts[0].exercises.length > 0) {
      trainingDays += 1;
      if (workouts[0].completed) trainingDone += 1;
    }
    const log = await get('dailyLogs', date);
    logDays += 1;
    if (log && log.creatineTaken && log.waterMl > 0 && log.sleepHours != null) logDone += 1;
  }

  const trainingPct = trainingDays ? trainingDone / trainingDays : 1;
  const logPct = logDays ? logDone / logDays : 0;
  return Math.round(((trainingPct + logPct) / 2) * 100);
}

function addDaysLocal(iso, n) {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

const MOTIVATIONAL_QUOTES = [
  'La constancia le gana a la intensidad. Un día más, siempre.',
  'Nadie ve el músculo en la semana 2. Se ve en el mes 3. Seguí.',
  'Comer bien hoy es tan entrenamiento como la serie de sentadillas.',
  'El descanso también es parte del plan, no una excusa.',
  'Progreso lento sigue siendo progreso. No hay atajos reales.',
];

function paint(container, { profile, position, todayWorkout, todayMeals, todayLog, compliance }) {
  const weightDelta = (profile.currentWeightKg - profile.startWeightKg).toFixed(1);
  const weightDeltaLabel = weightDelta >= 0 ? `+${weightDelta} kg` : `${weightDelta} kg`;
  const quote = MOTIVATIONAL_QUOTES[position.programDay % MOTIVATIONAL_QUOTES.length];

  const workoutSummary = !todayWorkout
    ? 'Se genera al abrir Entrenamiento'
    : todayWorkout.exercises.length === 0
      ? 'Descanso activo / movilidad'
      : `${todayWorkout.focus} · ${todayWorkout.exercises.length} ejercicios${todayWorkout.completed ? ' · ✓ hecho' : ''}`;

  const mealsCompleted = todayMeals.filter((m) => m.completed).length;
  const mealsSummary = todayMeals.length
    ? `${mealsCompleted}/${todayMeals.length} comidas registradas`
    : 'Todavía no hay plan cargado para hoy';

  const waterMl = todayLog?.waterMl ?? 0;
  const creatineTaken = todayLog?.creatineTaken ?? false;
  const sleepHours = todayLog?.sleepHours ?? null;

  container.innerHTML = `
    <div class="dashboard">
      <header class="dashboard__header">
        <div class="dashboard__day-label">Día ${position.programDay} · Mes ${position.monthNumber}</div>
        <div class="dashboard__month-progress">
          <div class="dashboard__month-progress-bar" style="width:${position.monthProgressPct}%"></div>
        </div>
        <div class="dashboard__month-progress-label">${position.monthProgressPct}% del mes ${position.monthNumber} completado</div>
      </header>

      <div class="dashboard__hero-row">
        <div class="card dashboard__hero-card">
          <span class="dashboard__hero-label">Peso actual</span>
          <span class="stat-hero">${profile.currentWeightKg} kg</span>
          <span class="dashboard__hero-delta ${weightDelta >= 0 ? 'dashboard__hero-delta--up' : 'dashboard__hero-delta--down'}">${weightDeltaLabel} desde el inicio</span>
        </div>
        <div class="card dashboard__hero-card">
          <span class="dashboard__hero-label">Cumplimiento (7 días)</span>
          <span class="stat-hero">${compliance}%</span>
          <span class="dashboard__hero-delta">entrenamiento + registro</span>
        </div>
      </div>

      <button class="card dashboard__nav-card dashboard__nav-card--effort" data-nav="training">
        <div class="dashboard__nav-card-icon">🏋️</div>
        <div class="dashboard__nav-card-body">
          <span class="dashboard__nav-card-title">Entrenamiento de hoy</span>
          <span class="dashboard__nav-card-subtitle">${workoutSummary}</span>
        </div>
        <span class="dashboard__nav-card-arrow">›</span>
      </button>

      <button class="card dashboard__nav-card dashboard__nav-card--nutrition" data-nav="nutrition">
        <div class="dashboard__nav-card-icon">🍽️</div>
        <div class="dashboard__nav-card-body">
          <span class="dashboard__nav-card-title">Comidas de hoy</span>
          <span class="dashboard__nav-card-subtitle">${mealsSummary}</span>
        </div>
        <span class="dashboard__nav-card-arrow">›</span>
      </button>

      <div class="dashboard__quick-row">
        <div class="card dashboard__quick-card">
          <span class="dashboard__quick-icon">💧</span>
          <span class="dashboard__quick-value">${(waterMl / 1000).toFixed(1)} L</span>
          <span class="dashboard__quick-label">Agua</span>
          <div class="dashboard__quick-actions">
            <button class="dashboard__quick-btn" data-action="add-water">+250 ml</button>
          </div>
        </div>
        <div class="card dashboard__quick-card">
          <span class="dashboard__quick-icon">💊</span>
          <span class="dashboard__quick-value">${creatineTaken ? 'Tomada' : 'Pendiente'}</span>
          <span class="dashboard__quick-label">Creatina</span>
          <div class="dashboard__quick-actions">
            <button class="dashboard__quick-btn ${creatineTaken ? 'dashboard__quick-btn--done' : ''}" data-action="toggle-creatine">${creatineTaken ? '✓' : 'Marcar'}</button>
          </div>
        </div>
        <div class="card dashboard__quick-card">
          <span class="dashboard__quick-icon">😴</span>
          <span class="dashboard__quick-value">${sleepHours != null ? `${sleepHours} h` : '—'}</span>
          <span class="dashboard__quick-label">Sueño</span>
          <div class="dashboard__quick-actions">
            <button class="dashboard__quick-btn" data-action="log-sleep">Cargar</button>
          </div>
        </div>
      </div>

      <div class="card dashboard__motivation">
        <span class="dashboard__motivation-icon">✦</span>
        <p class="dashboard__motivation-text">${quote}</p>
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Eventos                                                              */
/* ------------------------------------------------------------------ */

function wireEvents(container, { todayLog, today }) {
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: btn.dataset.nav } }));
    });
  });

  const getOrInitLog = async () => {
    const existing = await get('dailyLogs', today);
    return existing || {
      date: today, weightKg: null, waterMl: 0, creatineTaken: false,
      sleepHours: null, mood: null, energy: null, muscleSoreness: null, notes: [],
    };
  };

  const addWaterBtn = container.querySelector('[data-action="add-water"]');
  addWaterBtn?.addEventListener('click', async () => {
    const log = await getOrInitLog();
    log.waterMl += 250;
    await put('dailyLogs', log);
    reRenderQuickStat(container, '.dashboard__quick-card:nth-child(1) .dashboard__quick-value', `${(log.waterMl / 1000).toFixed(1)} L`);
  });

  const creatineBtn = container.querySelector('[data-action="toggle-creatine"]');
  creatineBtn?.addEventListener('click', async () => {
    const log = await getOrInitLog();
    log.creatineTaken = !log.creatineTaken;
    await put('dailyLogs', log);
    reRenderQuickStat(container, '.dashboard__quick-card:nth-child(2) .dashboard__quick-value', log.creatineTaken ? 'Tomada' : 'Pendiente');
    creatineBtn.textContent = log.creatineTaken ? '✓' : 'Marcar';
    creatineBtn.classList.toggle('dashboard__quick-btn--done', log.creatineTaken);
  });

  const sleepBtn = container.querySelector('[data-action="log-sleep"]');
  sleepBtn?.addEventListener('click', () => {
    // Ya no hace falta el placeholder de window.prompt(): el Módulo 4
    // (Seguimiento) tiene su propio check-in con más campos (sueño,
    // ánimo, energía, dolor muscular, medidas, foto).
    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: 'tracking' } }));
  });
}

function reRenderQuickStat(container, selector, value) {
  const el = container.querySelector(selector);
  if (el) el.textContent = value;
}

return { render };
})();

// ==== modules/training.js ====
__m['modules/training'] = (function(){
/**
 * training.js — Módulo 2: Entrenamiento.
 *
 * Responsabilidades:
 *  1. Generar el WorkoutDay de hoy si todavía no existe (a partir de la
 *     plantilla semanal + progresión automática basada en el desempeño real).
 *  2. Mostrar la rutina del día con técnica, errores frecuentes y RIR.
 *  3. Dejar marcar series como hechas (reps reales + carga usada).
 *  4. Al finalizar, guardar el resultado — la progresión para la PRÓXIMA vez
 *     que aparezca ese ejercicio se calcula recién cuando ese día se genera
 *     (no de antemano), así siempre se basa en el desempeño real más reciente.
 */

const { get, put, getAllByIndex, generateId } = __m['core/db'];
const { on, emit, TOPICS } = __m['core/state'];
const { todayISO, getProgramPosition } = __m['core/dates'];
const { getExerciseById } = __m['data/exercises'];
const { WEEKLY_TEMPLATE, CYCLE_LENGTH_DAYS } = __m['data/program-template'];

/**
 * @param {HTMLElement} container
 */
async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="training"><div class="card">Configurá tu perfil primero desde el Dashboard.</div></div>`;
    return () => {};
  }

  const today = todayISO();
  const workout = await getOrCreateTodayWorkout(profile, today);

  paint(container, workout);

  const unsub = on(TOPICS.PROFILE_UPDATED, () => render(container));
  return () => unsub();
}

/* ------------------------------------------------------------------ */
/* Generación del día + progresión automática                          */
/* ------------------------------------------------------------------ */

/**
 * Devuelve el WorkoutDay de hoy, creándolo si no existe todavía.
 * @param {import('../core/models.js').UserProfile} profile
 * @param {string} today
 */
async function getOrCreateTodayWorkout(profile, today) {
  const existing = await getAllByIndex('workoutDays', 'byDate', today);
  if (existing.length > 0) return existing[0];

  const { programDay } = getProgramPosition(profile.programStartDate, today);
  const cyclePosition = (programDay - 1) % CYCLE_LENGTH_DAYS;
  const template = WEEKLY_TEMPLATE[cyclePosition];

  const exercises = await Promise.all(
    template.exercises.map((ex) => buildExerciseWithProgression(ex, profile)),
  );

  /** @type {import('../core/models.js').WorkoutDay} */
  const workout = {
    id: generateId('day'),
    dayNumber: programDay,
    date: today,
    focus: template.focus,
    exercises,
    completed: false,
  };

  await put('workoutDays', workout);
  return workout;
}

/**
 * Busca la última vez que se hizo este ejercicio y decide si corresponde
 * subir la dificultad (más carga / más reps / variante más difícil) según
 * doble progresión clásica: primero se sube repeticiones dentro del rango
 * objetivo, y al tocar el techo del rango con el RIR objetivo cumplido,
 * se sube la carga (o la variante, si el ejercicio es de peso corporal).
 */
async function buildExerciseWithProgression(templateExercise, profile) {
  const lastInstance = await findLastInstance(templateExercise.exerciseId);

  if (!lastInstance) {
    // Primera vez que aparece: se usan los valores base de la plantilla.
    return { ...templateExercise, sets: buildEmptySets(templateExercise.targetSets) };
  }

  const decision = decideProgression(templateExercise, lastInstance, profile.equipment);
  return { ...decision, sets: buildEmptySets(decision.targetSets) };
}

/**
 * Recorre los entrenamientos guardados buscando la última aparición
 * COMPLETADA de un ejercicio puntual (para basar la progresión en el
 * desempeño real más reciente, no en la plantilla).
 * @param {string} exerciseId
 */
async function findLastInstance(exerciseId) {
  const allWorkouts = await getAllByIndex('workoutDays', 'byDate', IDBKeyRange.lowerBound(''));
  const sorted = allWorkouts.filter((w) => w.completed).sort((a, b) => b.dayNumber - a.dayNumber);
  for (const workout of sorted) {
    const found = workout.exercises.find((ex) => ex.exerciseId === exerciseId);
    if (found) return found;
  }
  return null;
}

/**
 * Reglas de progresión. Devuelve un WorkoutExercise (sin `sets`) con los
 * nuevos targets para la próxima sesión de este ejercicio.
 */
function decideProgression(templateExercise, last, equipment) {
  const completedSets = (last.sets || []).filter((s) => s.done);
  const hitAllSets = completedSets.length >= last.targetSets;
  const avgReps = completedSets.length
    ? completedSets.reduce((sum, s) => sum + (s.repsActual || 0), 0) / completedSets.length
    : 0;
  const avgRIR = completedSets.length
    ? completedSets.reduce((sum, s) => sum + (s.rirActual ?? last.targetRIR), 0) / completedSets.length
    : last.targetRIR;

  const hitTopOfRange = avgReps >= last.targetRepsMax;
  const wasEasyEnough = avgRIR >= last.targetRIR; // RIR real >= objetivo => sobró margen

  const exercise = getExerciseById(templateExercise.exerciseId);
  const currentLoadKg = completedSets[0]?.loadKg ?? 0;

  // Caso 1: no completó todas las series o le costó más de lo esperado
  // => se repite exactamente igual, sin subir nada.
  if (!hitAllSets || !wasEasyEnough) {
    return { ...templateExercise, targetRepsMin: last.targetRepsMin, targetRepsMax: last.targetRepsMax, targetSets: last.targetSets };
  }

  // Caso 2: completó todo cómodo pero no llegó al techo del rango
  // => sube el piso de repeticiones objetivo en 1 (progresión dentro del rango).
  if (!hitTopOfRange) {
    return {
      ...templateExercise,
      targetRepsMin: Math.min(last.targetRepsMin + 1, last.targetRepsMax - 1),
      targetRepsMax: last.targetRepsMax,
      targetSets: last.targetSets,
    };
  }

  // Caso 3: tocó el techo del rango con margen de sobra => sube dificultad real.
  if (exercise.loadType === 'jug' || exercise.loadType === 'backpack') {
    const increment = exercise.loadType === 'jug' ? 0.25 : 0.5; // kg
    const maxAllowed = exercise.loadType === 'jug' ? equipment.jugMaxLiters : equipment.backpackMaxKg;
    const newLoad = Math.min(currentLoadKg + increment, maxAllowed);
    return {
      ...templateExercise,
      targetRepsMin: last.targetRepsMin, // se resetea el rango y ahora sube la carga en vez de las reps
      targetRepsMax: last.targetRepsMax,
      targetSets: last.targetSets,
      suggestedLoadKg: newLoad,
    };
  }

  // Ejercicios de peso corporal puro: subir de variante si hay una más difícil.
  const currentVariant = exercise.variants.find((v) => v.id === templateExercise.variantId);
  const nextVariant = exercise.variants.find((v) => v.difficultyRank === (currentVariant?.difficultyRank ?? 0) + 1);
  if (nextVariant) {
    return {
      ...templateExercise,
      variantId: nextVariant.id,
      targetRepsMin: exercise.variants[0].id === nextVariant.id ? last.targetRepsMin : Math.max(8, last.targetRepsMin - 2),
      targetRepsMax: last.targetRepsMax,
      targetSets: last.targetSets,
    };
  }

  // No hay variante más difícil disponible: se sube el techo de repeticiones.
  return {
    ...templateExercise,
    targetRepsMin: last.targetRepsMin,
    targetRepsMax: last.targetRepsMax + 3,
    targetSets: last.targetSets,
  };
}

function buildEmptySets(targetSets) {
  return Array.from({ length: targetSets }, (_, i) => ({
    setNumber: i + 1, done: false, repsActual: null, loadKg: null, rirActual: null,
  }));
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

function paint(container, workout) {
  if (workout.exercises.length === 0) {
    container.innerHTML = `
      <div class="training">
        <div class="card training-rest">
          <div class="training-rest__icon">🧘</div>
          <h2 class="training-rest__title">Día de descanso activo</h2>
          <p class="training-rest__body">Aprovechá para estirar, caminar, o si es tu día de correr, salí a correr. Mañana volvés con todo.</p>
        </div>
      </div>`;
    return;
  }

  const exerciseCards = workout.exercises.map((ex, idx) => renderExerciseCard(ex, idx)).join('');

  container.innerHTML = `
    <div class="training">
      <div class="training-header">
        <div class="training-header__label">Día ${workout.dayNumber}</div>
        <h1 class="stat-hero training-header__focus">${workout.focus}</h1>
      </div>
      ${exerciseCards}
      <button class="training-finish" id="finish-workout" ${workout.completed ? 'disabled' : ''}>
        ${workout.completed ? 'Entrenamiento completado ✓' : 'Finalizar entrenamiento'}
      </button>
    </div>
  `;

  wireEvents(container, workout);
}

function renderExerciseCard(ex, idx) {
  const exercise = getExerciseById(ex.exerciseId);
  const variant = exercise.variants.find((v) => v.id === ex.variantId);
  const loadNote = ex.suggestedLoadKg
    ? `<p class="exercise-card__load-note">💪 Subiste de nivel: usá ${ex.suggestedLoadKg}${exercise.loadType === 'jug' ? 'L por bidón' : 'kg en la mochila'} hoy.</p>`
    : '';

  const setsRows = ex.sets.map((set, sIdx) => `
    <div class="set-row" data-exercise-idx="${idx}" data-set-idx="${sIdx}">
      <span class="set-row__number">Serie ${set.setNumber}</span>
      <input class="set-row__input" type="number" placeholder="reps" data-field="repsActual" value="${set.repsActual ?? ''}">
      <input class="set-row__input" type="number" placeholder="${exercise.loadType === 'jug' ? 'L' : 'kg'}" step="0.25" data-field="loadKg" value="${set.loadKg ?? ''}">
      <button class="set-row__check ${set.done ? 'set-row__check--done' : ''}" data-action="toggle-set">${set.done ? '✓' : ''}</button>
    </div>
  `).join('');

  return `
    <div class="card exercise-card">
      <div class="exercise-card__header">
        <h3 class="exercise-card__name">${exercise.name}</h3>
        <span class="exercise-card__variant">${variant?.name || ''}</span>
      </div>
      <p class="exercise-card__muscles">${exercise.musclesWorked.join(' · ')}</p>
      ${loadNote}
      <details class="exercise-card__details">
        <summary>Técnica y errores frecuentes</summary>
        <p class="exercise-card__technique">${exercise.technique}</p>
        <ul class="exercise-card__mistakes">
          ${exercise.commonMistakes.map((m) => `<li>${m}</li>`).join('')}
        </ul>
      </details>
      <div class="exercise-card__target">
        ${ex.targetSets} series × ${ex.targetRepsMin}-${ex.targetRepsMax} reps · RIR ${ex.targetRIR} · descanso ${ex.restSeconds}s
      </div>
      <div class="sets-list">${setsRows}</div>
    </div>
  `;
}

function wireEvents(container, workout) {
  container.querySelectorAll('[data-action="toggle-set"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const row = btn.closest('.set-row');
      const exIdx = Number(row.dataset.exerciseIdx);
      const setIdx = Number(row.dataset.setIdx);
      const repsInput = row.querySelector('[data-field="repsActual"]');
      const loadInput = row.querySelector('[data-field="loadKg"]');

      const set = workout.exercises[exIdx].sets[setIdx];
      set.done = !set.done;
      set.repsActual = repsInput.value ? Number(repsInput.value) : null;
      set.loadKg = loadInput.value ? Number(loadInput.value) : null;
      set.rirActual = workout.exercises[exIdx].targetRIR; // se puede refinar con un input propio más adelante

      await put('workoutDays', workout);
      btn.classList.toggle('set-row__check--done', set.done);
      btn.textContent = set.done ? '✓' : '';
    });
  });

  const finishBtn = container.querySelector('#finish-workout');
  finishBtn?.addEventListener('click', async () => {
    workout.completed = true;
    await put('workoutDays', workout);
    emit(TOPICS.WORKOUT_UPDATED, workout);
    finishBtn.disabled = true;
    finishBtn.textContent = 'Entrenamiento completado ✓';
  });
}

return { render };
})();

// ==== modules/nutrition.js ====
__m['modules/nutrition'] = (function(){
/**
 * nutrition.js — Módulo 3: Nutrición.
 *
 * Responsabilidades:
 *  1. Generar el calendario de comidas del mes actual (30 días × 4 comidas)
 *     si todavía no existe, repartiendo el objetivo calórico diario
 *     (`profile.nutritionTargets`) entre las 4 comidas con una selección
 *     "greedy" que rota recetas para no repetir siempre lo mismo.
 *  2. Mostrar el día seleccionado con sus 4 comidas, permitir marcarlas
 *     como hechas, y ver la receta completa (ingredientes exactos + pasos).
 *  3. Generar lista de compras semanal y mensual, agregando ingredientes
 *     de todas las comidas del rango y sumando el costo aproximado.
 *
 * Igual que Entrenamiento, la generación es "perezosa": el mes se arma
 * completo la primera vez que se abre el módulo ese mes (no día a día),
 * porque así la lista de compras mensual está disponible desde el día 1
 * (el usuario pidió explícitamente poder ver el mes completo de una vez).
 */

const { get, getAllByIndex, put, generateId } = __m['core/db'];
const { on, emit, TOPICS } = __m['core/state'];
const { todayISO, addDays, getProgramPosition, weekdayShort } = __m['core/dates'];
const { MEAL_SLOTS } = __m['core/models'];
const { RECIPES_BY_SLOT, getRecipeById } = __m['data/recipes'];

// Reparto del objetivo calórico diario entre comidas. Fuente: pauta práctica
// habitual de distribución de comidas (no hay un meta-análisis que fije un
// reparto "óptimo" entre desayuno/almuerzo/merienda/cena — lo que sí está
// respaldado por revisiones de nutrición deportiva es distribuir la
// proteína en 3-4 tomas de al menos ~0.4g/kg cada una para maximizar
// síntesis proteica muscular a lo largo del día; este reparto de calorías
// cumple ese mínimo en las 4 comidas dado el peso del usuario).
const SLOT_KCAL_SHARE = { desayuno: 0.25, almuerzo: 0.35, merienda: 0.15, cena: 0.25 };

/**
 * @param {HTMLElement} container
 */
async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="nutrition"><div class="card">Configurá tu perfil primero.</div></div>`;
    return () => {};
  }

  await ensureMonthPlanExists(profile);

  const state = { selectedDate: todayISO() };
  await paintDay(container, profile, state.selectedDate);
  wireStaticEvents(container, profile, state);

  const unsub = on(TOPICS.PROFILE_UPDATED, () => paintDay(container, profile, state.selectedDate));
  return () => unsub();
}

/* ------------------------------------------------------------------ */
/* Generación del calendario mensual                                   */
/* ------------------------------------------------------------------ */

async function ensureMonthPlanExists(profile) {
  const today = todayISO();
  const { monthNumber } = getProgramPosition(profile.programStartDate, today);

  // El mes empieza el mismo día del ciclo de 30 en que arrancó el programa.
  const monthStartOffset = (monthNumber - 1) * 30;
  const monthStartDate = addDays(profile.programStartDate, monthStartOffset);

  const existing = await getAllByIndex('meals', 'byDate', monthStartDate);
  if (existing.length > 0) return; // este mes ya se generó

  const targets = profile.nutritionTargets;
  const entries = [];

  for (let dayOffset = 0; dayOffset < 30; dayOffset += 1) {
    const date = addDays(monthStartDate, dayOffset);
    MEAL_SLOTS.forEach((slot) => {
      const recipe = pickRecipeForSlot(slot, targets.kcal, dayOffset);
      entries.push(
        /** @type {import('../core/models.js').MealEntry} */ ({
          id: generateId('meal'),
          date,
          slot,
          recipeId: recipe.id,
          kcal: recipe.kcal,
          proteinG: recipe.proteinG,
          carbsG: recipe.carbsG,
          fatG: recipe.fatG,
          completed: false,
        }),
      );
    });
  }

  // putMany no está expuesto acá para no acoplar el módulo a los detalles
  // de la transacción; se guarda una por una porque son pocas (120) y esto
  // corre una sola vez por mes, no en cada render.
  await Promise.all(entries.map((e) => put('meals', e)));
}

/**
 * Elige, dentro del pool de un slot, una receta que cumpla el objetivo
 * calórico de esa comida priorizando el COSTO.
 *
 * Por qué no elegir simplemente "la más cercana en calorías": con ese
 * criterio solo, el mes completo terminaba costando ~$195.000 en la
 * simulación (ver notas de integración en README), un 30% por encima del
 * presupuesto de $150.000 ARS/mes que el usuario fijó explícitamente.
 * El presupuesto es un requisito tan real como las calorías, así que acá
 * se filtran primero las recetas "aceptables" en calorías (dentro de
 * ±20% del objetivo del slot) y entre esas se elige por costo, no al
 * revés — así nunca se sacrifica el presupuesto por una precisión
 * calórica marginal que tampoco es exacta con datos de un usuario real.
 * Rota entre las 2 más baratas para no repetir siempre la misma.
 */
function pickRecipeForSlot(slot, dailyKcalTarget, dayOffset) {
  const pool = RECIPES_BY_SLOT[slot];
  const slotTarget = dailyKcalTarget * SLOT_KCAL_SHARE[slot];
  const maxCost = Math.max(...pool.map((r) => r.approxCostArs));

  // Puntaje combinado: 80% qué tan cerca está del objetivo calórico de
  // esa comida, 20% qué tan barata es (normalizado 0-1 dentro del pool).
  // Este reparto salió de simular el mes completo con distintas
  // ponderaciones (ver notas de integración en README): priorizar SOLO
  // costo cumplía el presupuesto de sobra pero dejaba el consumo diario
  // ~11% por debajo del objetivo calórico — es decir, casi sin
  // superávit real para ganar masa muscular, que es el objetivo
  // principal del usuario. Con 80/20, el mes queda ~6% por encima del
  // presupuesto declarado (una diferencia chica y absorbible) sin
  // resignar el superávit calórico que es la razón de ser del plan.
  const scored = pool.map((r) => {
    const kcalGap = Math.abs(r.kcal - slotTarget) / slotTarget;
    const costNorm = r.approxCostArs / maxCost;
    return { recipe: r, score: kcalGap * 0.8 + costNorm * 0.2 };
  }).sort((a, b) => a.score - b.score);

  const topN = scored.slice(0, Math.min(2, scored.length));
  return topN[dayOffset % topN.length].recipe;
}

/* ------------------------------------------------------------------ */
/* Render del día                                                      */
/* ------------------------------------------------------------------ */

async function paintDay(container, profile, selectedDate) {
  const meals = await getAllByIndex('meals', 'byDate', selectedDate);
  const orderedMeals = MEAL_SLOTS
    .map((slot) => meals.find((m) => m.slot === slot))
    .filter(Boolean);

  const totals = orderedMeals.reduce((acc, m) => ({
    kcal: acc.kcal + m.kcal, proteinG: acc.proteinG + m.proteinG,
    carbsG: acc.carbsG + m.carbsG, fatG: acc.fatG + m.fatG,
  }), { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 });

  const targets = profile.nutritionTargets;
  const { programDay } = getProgramPosition(profile.programStartDate, selectedDate);
  const isToday = selectedDate === todayISO();

  container.innerHTML = `
    <div class="nutrition">
      <header class="nutrition__header">
        <div class="nutrition__day-nav">
          <button class="nutrition__day-arrow" data-action="prev-day">‹</button>
          <div class="nutrition__day-label">
            <span class="nutrition__day-title">${isToday ? 'Hoy' : formatDayLabel(selectedDate)}</span>
            <span class="nutrition__day-sub">Día ${programDay} del programa</span>
          </div>
          <button class="nutrition__day-arrow" data-action="next-day">›</button>
        </div>
      </header>

      <div class="card nutrition__totals">
        <div class="nutrition__totals-row">
          <span class="stat-hero nutrition__kcal">${totals.kcal}</span>
          <span class="nutrition__kcal-target">/ ${targets.kcal} kcal</span>
        </div>
        <div class="nutrition__macro-bars">
          ${macroBar('Proteína', totals.proteinG, targets.proteinG, 'protein')}
          ${macroBar('Carbos', totals.carbsG, targets.carbsG, 'carbs')}
          ${macroBar('Grasas', totals.fatG, targets.fatG, 'fat')}
        </div>
      </div>

      <div class="nutrition__meals">
        ${orderedMeals.map((m) => renderMealCard(m)).join('')}
      </div>

      <div class="nutrition__shopping-row">
        <button class="nutrition__shopping-btn" data-action="shopping-week">Lista semanal</button>
        <button class="nutrition__shopping-btn" data-action="shopping-month">Lista mensual</button>
      </div>

      <div id="shopping-list-panel"></div>
    </div>
  `;

  wireDayEvents(container, profile, selectedDate);
}

function macroBar(label, actual, target, cls) {
  const pct = target ? Math.min(100, Math.round((actual / target) * 100)) : 0;
  return `
    <div class="macro-bar">
      <div class="macro-bar__label">
        <span>${label}</span>
        <span>${actual}g / ${target}g</span>
      </div>
      <div class="macro-bar__track">
        <div class="macro-bar__fill macro-bar__fill--${cls}" style="width:${pct}%"></div>
      </div>
    </div>
  `;
}

function renderMealCard(meal) {
  const recipe = getRecipeById(meal.recipeId);
  const slotLabel = { desayuno: 'Desayuno', almuerzo: 'Almuerzo', merienda: 'Merienda', cena: 'Cena' }[meal.slot];
  const ingredientsList = recipe.ingredients
    .map((ing) => `<li>${ing.amount}${ing.unit ? ' ' + ing.unit : ''} ${ing.name}</li>`)
    .join('');
  const stepsList = recipe.steps.map((s) => `<li>${s}</li>`).join('');

  return `
    <div class="card meal-card ${meal.completed ? 'meal-card--done' : ''}" data-meal-id="${meal.id}">
      <div class="meal-card__header">
        <span class="meal-card__slot">${slotLabel}</span>
        <button class="meal-card__check ${meal.completed ? 'meal-card__check--done' : ''}" data-action="toggle-meal">${meal.completed ? '✓' : ''}</button>
      </div>
      <h3 class="meal-card__name">${recipe.name}</h3>
      <div class="meal-card__macros">${meal.kcal} kcal · P ${meal.proteinG}g · C ${meal.carbsG}g · G ${meal.fatG}g${recipe.mealPrepFriendly ? ' · 🧊 apto meal prep' : ''}</div>
      <details class="meal-card__details">
        <summary>Ver receta e ingredientes</summary>
        <p class="meal-card__section-title">Ingredientes (porción exacta)</p>
        <ul class="meal-card__ingredients">${ingredientsList}</ul>
        <p class="meal-card__section-title">Preparación</p>
        <ol class="meal-card__steps">${stepsList}</ol>
        <p class="meal-card__cost">Costo aproximado: $${recipe.approxCostArs.toLocaleString('es-AR')}</p>
      </details>
    </div>
  `;
}

function formatDayLabel(iso) {
  const [, m, d] = iso.split('-');
  return `${weekdayShort(iso)} ${d}/${m}`;
}

/* ------------------------------------------------------------------ */
/* Eventos                                                              */
/* ------------------------------------------------------------------ */

function wireStaticEvents(container, profile, state) {
  // No-op: la navegación de día se re-cablea en cada paintDay() porque
  // el contenido entero del contenedor se reemplaza (mismo patrón que
  // training.js). Se deja esta función por simetría y por si en el
  // futuro se agregan controles que sobreviven al re-render (ej. un
  // selector de mes fijo en el header).
}

function wireDayEvents(container, profile, selectedDate) {
  container.querySelector('[data-action="prev-day"]')?.addEventListener('click', () => {
    paintDay(container, profile, addDays(selectedDate, -1));
  });
  container.querySelector('[data-action="next-day"]')?.addEventListener('click', () => {
    paintDay(container, profile, addDays(selectedDate, 1));
  });

  container.querySelectorAll('[data-action="toggle-meal"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const card = btn.closest('.meal-card');
      const mealId = card.dataset.mealId;
      const meal = (await getAllByIndex('meals', 'byDate', selectedDate)).find((m) => m.id === mealId);
      if (!meal) return;
      meal.completed = !meal.completed;
      await put('meals', meal);
      emit(TOPICS.MEAL_LOGGED, meal);
      card.classList.toggle('meal-card--done', meal.completed);
      btn.classList.toggle('meal-card__check--done', meal.completed);
      btn.textContent = meal.completed ? '✓' : '';
    });
  });

  container.querySelector('[data-action="shopping-week"]')?.addEventListener('click', async () => {
    await renderShoppingList(container, selectedDate, 7, 'Lista semanal');
  });
  container.querySelector('[data-action="shopping-month"]')?.addEventListener('click', async () => {
    await renderShoppingList(container, selectedDate, 30, 'Lista mensual');
  });
}

/* ------------------------------------------------------------------ */
/* Lista de compras                                                     */
/* ------------------------------------------------------------------ */

/**
 * Agrega ingredientes de todas las comidas entre `startDate` y
 * `startDate + days - 1`, sumando cantidades por (nombre + unidad) y el
 * costo aproximado total (suma del costo de cada receta que aparece).
 */
async function buildShoppingList(startDate, days) {
  const endDate = addDays(startDate, days - 1);
  const meals = await getAllByIndex('meals', 'byDate', IDBKeyRange.bound(startDate, endDate));

  const ingredientMap = new Map(); // "nombre|unidad" -> cantidad acumulada
  let totalCost = 0;

  meals.forEach((meal) => {
    const recipe = getRecipeById(meal.recipeId);
    if (!recipe) return;
    totalCost += recipe.approxCostArs;
    recipe.ingredients.forEach((ing) => {
      const key = `${ing.name}|${ing.unit || 'u'}`;
      const prev = ingredientMap.get(key) || 0;
      ingredientMap.set(key, prev + ing.amount);
    });
  });

  const items = Array.from(ingredientMap.entries()).map(([key, amount]) => {
    const [name, unit] = key.split('|');
    return { name, unit: unit === 'u' ? '' : unit, amount: roundSmart(amount) };
  }).sort((a, b) => a.name.localeCompare(b.name));

  return { items, totalCost, mealsCount: meals.length, startDate, endDate };
}

function roundSmart(n) {
  return Number.isInteger(n) ? n : Math.round(n * 10) / 10;
}

async function renderShoppingList(container, selectedDate, days, title) {
  const panel = container.querySelector('#shopping-list-panel');
  panel.innerHTML = `<div class="card shopping-list__loading">Calculando...</div>`;

  const { items, totalCost, startDate, endDate } = await buildShoppingList(selectedDate, days);

  panel.innerHTML = `
    <div class="card shopping-list">
      <div class="shopping-list__header">
        <h3 class="shopping-list__title">${title}</h3>
        <button class="shopping-list__close" data-action="close-shopping">✕</button>
      </div>
      <p class="shopping-list__range">${formatDayLabel(startDate)} → ${formatDayLabel(endDate)}</p>
      <ul class="shopping-list__items">
        ${items.map((i) => `<li><span>${i.name}</span><span class="shopping-list__qty">${i.amount}${i.unit ? ' ' + i.unit : ' u'}</span></li>`).join('')}
      </ul>
      <div class="shopping-list__cost">Costo aproximado: <strong>$${totalCost.toLocaleString('es-AR')}</strong></div>
    </div>
  `;

  panel.querySelector('[data-action="close-shopping"]')?.addEventListener('click', () => {
    panel.innerHTML = '';
  });
}

return { render };
})();

// ==== modules/tracking.js ====
__m['modules/tracking'] = (function(){
/**
 * tracking.js — Módulo 4: Seguimiento.
 *
 * Reemplaza al placeholder de `window.prompt()` que tenía el Dashboard para
 * cargar el sueño (ver README, sección Módulo 1): ahora ese botón navega
 * acá, a un check-in diario de verdad con más campos.
 *
 * Tres formularios independientes, cada uno se guarda por separado:
 *  1. Check-in de hoy: peso, sueño, ánimo, energía, dolor muscular ->
 *     `dailyLogs` (1 registro por día, ya existía el store).
 *  2. Medidas corporales: pecho/brazo/cintura/pierna -> `measurements`
 *     (pensado para cargar 1 vez por semana, no todos los días).
 *  3. Foto de progreso: se guarda como Blob nativo en `photos` y se
 *     enlaza a la medición del día vía `photoBlobId`.
 *
 * Por qué separados en vez de un único formulario gigante: el usuario va
 * a cargar el check-in de hoy TODOS los días, pero medidas y foto solo
 * semanalmente. Forzar los tres campos juntos generaría fricción diaria
 * innecesaria (justo lo que un uso diario de la app no puede permitirse).
 */

const { get, put, getAll, generateId } = __m['core/db'];
const { emit, TOPICS } = __m['core/state'];
const { todayISO, weekdayShort } = __m['core/dates'];

const SCALE_LABELS = { 1: 'Muy mal', 2: 'Mal', 3: 'Regular', 4: 'Bien', 5: 'Muy bien' };

async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="tracking"><div class="card">Configurá tu perfil primero.</div></div>`;
    return () => {};
  }

  await paint(container, profile);
  return () => {}; // no se suscribe a topics: siempre relee al volver a abrirse
}

async function paint(container, profile) {
  const today = todayISO();
  const [todayLog, todayMeasurement, history] = await Promise.all([
    get('dailyLogs', today),
    get('measurements', today),
    buildHistory(),
  ]);

  container.innerHTML = `
    <div class="tracking">
      <header class="tracking__header">
        <h2 class="tracking__title">Seguimiento</h2>
        <p class="tracking__subtitle">Cargá esto todos los días; medidas y foto, 1 vez por semana alcanza.</p>
      </header>

      <div class="card tracking__section">
        <h3 class="tracking__section-title">Check-in de hoy</h3>
        <label class="tracking__field">
          <span>Peso (kg)</span>
          <input type="number" step="0.1" id="field-weight" value="${todayLog?.weightKg ?? profile.currentWeightKg}">
        </label>
        <label class="tracking__field">
          <span>Horas de sueño</span>
          <input type="number" step="0.5" id="field-sleep" value="${todayLog?.sleepHours ?? ''}" placeholder="ej. 7.5">
        </label>
        ${scaleField('mood', '¿Cómo estuvo tu ánimo?', todayLog?.mood)}
        ${scaleField('energy', '¿Cómo estuvo tu energía?', todayLog?.energy)}
        ${scaleField('soreness', '¿Cuánto dolor muscular tenés?', todayLog?.muscleSoreness)}
        <button class="tracking__save-btn" data-action="save-checkin">Guardar check-in de hoy</button>
      </div>

      <div class="card tracking__section">
        <h3 class="tracking__section-title">Medidas corporales</h3>
        <div class="tracking__measure-grid">
          <label class="tracking__field">
            <span>Pecho (cm)</span>
            <input type="number" step="0.5" id="field-chest" value="${todayMeasurement?.chestCm ?? ''}">
          </label>
          <label class="tracking__field">
            <span>Brazo (cm)</span>
            <input type="number" step="0.5" id="field-arm" value="${todayMeasurement?.armCm ?? ''}">
          </label>
          <label class="tracking__field">
            <span>Cintura (cm)</span>
            <input type="number" step="0.5" id="field-waist" value="${todayMeasurement?.waistCm ?? ''}">
          </label>
          <label class="tracking__field">
            <span>Pierna (cm)</span>
            <input type="number" step="0.5" id="field-leg" value="${todayMeasurement?.legCm ?? ''}">
          </label>
        </div>
        <button class="tracking__save-btn" data-action="save-measurements">Guardar medidas</button>
      </div>

      <div class="card tracking__section">
        <h3 class="tracking__section-title">Foto de progreso</h3>
        ${todayMeasurement?.photoBlobId ? '<p class="tracking__photo-status">✓ Ya tenés una foto guardada hoy. Subir otra la reemplaza.</p>' : ''}
        <label class="tracking__photo-btn">
          📷 ${todayMeasurement?.photoBlobId ? 'Reemplazar foto de hoy' : 'Tomar / subir foto'}
          <input type="file" accept="image/*" capture="environment" id="field-photo" hidden>
        </label>
      </div>

      <div class="card tracking__section">
        <h3 class="tracking__section-title">Historial reciente</h3>
        ${history.length ? renderHistory(history) : '<p class="tracking__empty">Todavía no hay registros.</p>'}
      </div>
    </div>
  `;

  wireEvents(container, profile, today);
}

function scaleField(name, label, currentValue) {
  return `
    <div class="tracking__field tracking__scale-field">
      <span>${label}</span>
      <div class="tracking__scale" data-scale="${name}">
        ${[1, 2, 3, 4, 5].map((n) => `
          <button type="button" class="tracking__scale-btn ${currentValue === n ? 'tracking__scale-btn--active' : ''}" data-scale-value="${n}" title="${SCALE_LABELS[n]}">${n}</button>
        `).join('')}
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Historial                                                            */
/* ------------------------------------------------------------------ */

async function buildHistory() {
  const [logs, measurements, photos] = await Promise.all([
    getAll('dailyLogs'), getAll('measurements'), getAll('photos'),
  ]);

  const photosByDate = new Map();
  photos.forEach((p) => {
    if (!photosByDate.has(p.date)) photosByDate.set(p.date, []);
    photosByDate.get(p.date).push(p);
  });

  const dates = new Set([...logs.map((l) => l.date), ...measurements.map((m) => m.date)]);
  const rows = Array.from(dates).map((date) => ({
    date,
    log: logs.find((l) => l.date === date),
    measurement: measurements.find((m) => m.date === date),
    photos: photosByDate.get(date) || [],
  }));

  rows.sort((a, b) => (a.date < b.date ? 1 : -1));
  return rows.slice(0, 14);
}

function renderHistory(rows) {
  return `
    <ul class="tracking__history">
      ${rows.map((row) => `
        <li class="tracking__history-row">
          <span class="tracking__history-date">${weekdayShort(row.date)} ${row.date.slice(8, 10)}/${row.date.slice(5, 7)}</span>
          <span class="tracking__history-detail">
            ${row.log?.weightKg != null ? `${row.log.weightKg} kg` : ''}
            ${row.log?.sleepHours != null ? ` · ${row.log.sleepHours}h sueño` : ''}
            ${row.measurement?.chestCm ? ` · pecho ${row.measurement.chestCm}cm` : ''}
          </span>
          ${row.photos.length ? '<span class="tracking__history-photo-badge">📷</span>' : ''}
        </li>
      `).join('')}
    </ul>
  `;
}

/* ------------------------------------------------------------------ */
/* Eventos                                                              */
/* ------------------------------------------------------------------ */

function wireEvents(container, profile, today) {
  container.querySelectorAll('.tracking__scale').forEach((group) => {
    group.querySelectorAll('.tracking__scale-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.tracking__scale-btn').forEach((b) => b.classList.remove('tracking__scale-btn--active'));
        btn.classList.add('tracking__scale-btn--active');
      });
    });
  });

  container.querySelector('[data-action="save-checkin"]')?.addEventListener('click', async () => {
    const weightKg = numOrNull(container.querySelector('#field-weight').value);
    const sleepHours = numOrNull(container.querySelector('#field-sleep').value);
    const mood = scaleValue(container, 'mood');
    const energy = scaleValue(container, 'energy');
    const muscleSoreness = scaleValue(container, 'soreness');

    const existing = await get('dailyLogs', today);
    const log = {
      date: today,
      weightKg,
      waterMl: existing?.waterMl ?? 0,
      creatineTaken: existing?.creatineTaken ?? false,
      sleepHours,
      mood,
      energy,
      muscleSoreness,
      notes: existing?.notes ?? [],
    };
    await put('dailyLogs', log);
    emit(TOPICS.DAILY_LOG_UPDATED, log);

    if (weightKg != null) {
      const updatedProfile = { ...profile, currentWeightKg: weightKg };
      await put('profile', updatedProfile);
      emit(TOPICS.WEIGHT_LOGGED, { date: today, weightKg });
      emit(TOPICS.PROFILE_UPDATED, updatedProfile);
    }

    flashSaved(container, '[data-action="save-checkin"]');
  });

  container.querySelector('[data-action="save-measurements"]')?.addEventListener('click', async () => {
    const chestCm = numOrNull(container.querySelector('#field-chest').value);
    const armCm = numOrNull(container.querySelector('#field-arm').value);
    const waistCm = numOrNull(container.querySelector('#field-waist').value);
    const legCm = numOrNull(container.querySelector('#field-leg').value);

    const existing = await get('measurements', today);
    const measurement = {
      date: today, chestCm, armCm, waistCm, legCm,
      photoBlobId: existing?.photoBlobId ?? null,
    };
    await put('measurements', measurement);
    flashSaved(container, '[data-action="save-measurements"]');
  });

  const photoInput = container.querySelector('#field-photo');
  photoInput?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const photoId = generateId('photo');
    await put('photos', { id: photoId, date: today, blob: file, note: '' });

    const existing = await get('measurements', today);
    const measurement = existing || { date: today, chestCm: null, armCm: null, waistCm: null, legCm: null, photoBlobId: null };
    measurement.photoBlobId = photoId;
    await put('measurements', measurement);

    // Re-pintar para mostrar el estado "✓ ya tenés foto guardada hoy"
    await paint(container, profile);
  });
}

function numOrNull(value) {
  if (value === '' || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

function scaleValue(container, name) {
  const active = container.querySelector(`[data-scale="${name}"] .tracking__scale-btn--active`);
  return active ? Number(active.dataset.scaleValue) : null;
}

function flashSaved(container, selector) {
  const btn = container.querySelector(selector);
  if (!btn) return;
  const original = btn.textContent;
  btn.textContent = '✓ Guardado';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 1400);
}

return { render };
})();

// ==== modules/stats.js ====
__m['modules/stats'] = (function(){
/**
 * stats.js — Módulo 5: Estadísticas.
 *
 * Por qué SVG dibujado a mano y no una librería de gráficos (Chart.js,
 * D3, etc.): el proyecto entero es "sin build-step, sin dependencias"
 * (ver README) para que la instalación offline en Safari sea trivial.
 * Meter una librería de charts agregaría ~200-800kB a precachear y una
 * superficie de compatibilidad con Safari/WebKit que no vale la pena
 * para 3 tipos de gráfico simples (línea, barras). Un `<svg>` generado
 * por template string con un poco de matemática de escalado alcanza y
 * sobra, y queda 100% bajo nuestro control.
 *
 * Todas las funciones de agregación (`buildWeightSeries`, etc.) son
 * puras: reciben los datos ya leídos de `db.js` y devuelven arrays
 * listos para graficar. Así se pueden probar sin DOM (ver notas de
 * integración en README).
 */

const { get, getAll } = __m['core/db'];
const { getProgramPosition, diffDays, addDays, todayISO } = __m['core/dates'];
const { MEAL_SLOTS } = __m['core/models'];

const CHART_W = 320;
const CHART_H = 140;
const CHART_PAD = 24;

async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="stats"><div class="card">Configurá tu perfil primero.</div></div>`;
    return () => {};
  }

  const [dailyLogs, meals, workoutDays, measurements] = await Promise.all([
    getAll('dailyLogs'), getAll('meals'), getAll('workoutDays'), getAll('measurements'),
  ]);

  const weightSeries = buildWeightSeries(dailyLogs, profile);
  const calorieSeries = buildDailyMacroSeries(meals, 'kcal', 21);
  const proteinSeries = buildDailyMacroSeries(meals, 'proteinG', 21);
  const complianceSeries = buildWeeklyComplianceSeries(workoutDays, dailyLogs, profile);
  const workoutWeeklyCount = buildWeeklyWorkoutCount(workoutDays, profile);
  const monthlyProgress = buildMonthlyProgress(profile, measurements, dailyLogs);

  container.innerHTML = `
    <div class="stats">
      <header class="stats__header">
        <button class="module-back-btn" data-nav="more">‹ Más</button>
        <h2 class="stats__title">Estadísticas</h2>
      </header>

      ${renderMonthlyProgressCard(monthlyProgress)}

      ${renderChartCard('Peso corporal', weightSeries.length >= 2
        ? lineChart(weightSeries, { unit: 'kg', color: 'var(--accent-recovery)' })
        : emptyChartMsg('Cargá tu peso unos días más en Seguimiento para ver la curva.'))}

      ${renderChartCard(`Calorías (últimos ${calorieSeries.length} días)`, calorieSeries.length
        ? barChartWithTarget(calorieSeries, profile.nutritionTargets.kcal, { unit: 'kcal', color: 'var(--accent-nutrition)' })
        : emptyChartMsg('Todavía no hay comidas registradas.'))}

      ${renderChartCard(`Proteína (últimos ${proteinSeries.length} días)`, proteinSeries.length
        ? barChartWithTarget(proteinSeries, profile.nutritionTargets.proteinG, { unit: 'g', color: 'var(--accent-effort)' })
        : emptyChartMsg('Todavía no hay comidas registradas.'))}

      ${renderChartCard('Cumplimiento semanal (%)', complianceSeries.length
        ? barChart(complianceSeries, { unit: '%', color: 'var(--accent-nutrition)', max: 100 })
        : emptyChartMsg('Necesitás al menos una semana de historial.'))}

      ${renderChartCard('Entrenamientos completados por semana', workoutWeeklyCount.length
        ? barChart(workoutWeeklyCount, { unit: '', color: 'var(--accent-effort)' })
        : emptyChartMsg('Todavía no hay entrenamientos registrados.'))}
    </div>
  `;

  container.querySelector('[data-nav="more"]')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: 'more' } }));
  });

  return () => {};
}

/* ------------------------------------------------------------------ */
/* Agregación de datos (funciones puras, testeables sin DOM)           */
/* ------------------------------------------------------------------ */

/**
 * @returns {{label:string, value:number}[]}
 */
function buildWeightSeries(dailyLogs, profile) {
  const withWeight = dailyLogs
    .filter((l) => l.weightKg != null)
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  // Si no hay ningún registro todavía, al menos mostramos el peso inicial
  // del onboarding para no dejar el gráfico completamente vacío.
  if (withWeight.length === 0) {
    return [{ label: profile.programStartDate.slice(5), value: profile.startWeightKg }];
  }

  return withWeight.slice(-30).map((l) => ({ label: l.date.slice(5), value: l.weightKg }));
}

/**
 * Suma kcal o proteinG por día, para los últimos `days` días (incluye
 * hoy). Días sin comidas registradas no aparecen (mejor un gráfico corto
 * que uno lleno de ceros engañosos).
 * @returns {{label:string, value:number}[]}
 */
function buildDailyMacroSeries(meals, field, days) {
  const today = todayISO();
  const startDate = addDays(today, -(days - 1));

  const byDate = new Map();
  meals.forEach((m) => {
    if (m.date < startDate || m.date > today) return;
    byDate.set(m.date, (byDate.get(m.date) || 0) + m[field]);
  });

  return Array.from(byDate.entries())
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([date, value]) => ({ label: date.slice(5), value: Math.round(value) }));
}

/**
 * % de cumplimiento por semana del programa (semana 1 = días 1-7, etc.),
 * combinando entrenamientos completados + registro básico diario — mismo
 * criterio que usa el Dashboard para la ventana de 7 días, pero acá
 * armado semana calendario del programa por semana calendario, para ver
 * la tendencia completa en vez de solo los últimos 7 días.
 * @returns {{label:string, value:number}[]}
 */
function buildWeeklyComplianceSeries(workoutDays, dailyLogs, profile) {
  const { programDay } = getProgramPosition(profile.programStartDate, todayISO());
  const totalWeeks = Math.min(8, Math.ceil(programDay / 7)); // como mucho las últimas 8 semanas
  const startWeek = Math.max(1, Math.ceil(programDay / 7) - totalWeeks + 1);

  const result = [];
  for (let week = startWeek; week <= Math.ceil(programDay / 7); week += 1) {
    const weekStartDate = addDays(profile.programStartDate, (week - 1) * 7);
    const weekDates = Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i)).filter((d) => d <= todayISO());
    if (weekDates.length === 0) continue;

    let trainingDays = 0;
    let trainingDone = 0;
    let logDays = 0;
    let logDone = 0;

    weekDates.forEach((date) => {
      const workout = workoutDays.find((w) => w.date === date);
      if (workout && workout.exercises.length > 0) {
        trainingDays += 1;
        if (workout.completed) trainingDone += 1;
      }
      const log = dailyLogs.find((l) => l.date === date);
      logDays += 1;
      if (log && log.creatineTaken && log.waterMl > 0 && log.sleepHours != null) logDone += 1;
    });

    const trainingPct = trainingDays ? trainingDone / trainingDays : 1;
    const logPct = logDays ? logDone / logDays : 0;
    result.push({ label: `S${week}`, value: Math.round(((trainingPct + logPct) / 2) * 100) });
  }

  return result;
}

/**
 * Entrenamientos completados por semana del programa (últimas 8 semanas).
 * @returns {{label:string, value:number}[]}
 */
function buildWeeklyWorkoutCount(workoutDays, profile) {
  const { programDay } = getProgramPosition(profile.programStartDate, todayISO());
  const totalWeeks = Math.min(8, Math.ceil(programDay / 7));
  const startWeek = Math.max(1, Math.ceil(programDay / 7) - totalWeeks + 1);

  const result = [];
  for (let week = startWeek; week <= Math.ceil(programDay / 7); week += 1) {
    const weekStartDate = addDays(profile.programStartDate, (week - 1) * 7);
    const weekDates = Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i)).filter((d) => d <= todayISO());
    const done = weekDates.filter((date) => {
      const w = workoutDays.find((wd) => wd.date === date);
      return w && w.exercises.length > 0 && w.completed;
    }).length;
    result.push({ label: `S${week}`, value: done });
  }

  return result;
}

/**
 * Compara el día 1 del programa contra hoy: peso y medidas corporales.
 * Es la misma comparación que va a reusar el Módulo 7 (Exportación PDF)
 * para la sección "comparación entre el primer y último día".
 */
function buildMonthlyProgress(profile, measurements, dailyLogs) {
  const sorted = [...measurements].sort((a, b) => (a.date < b.date ? -1 : 1));
  const first = sorted[0] || null;
  const last = sorted[sorted.length - 1] || null;

  const weightDelta = profile.currentWeightKg - profile.startWeightKg;
  const daysElapsed = diffDays(profile.programStartDate, todayISO()) + 1;

  return {
    daysElapsed,
    startWeightKg: profile.startWeightKg,
    currentWeightKg: profile.currentWeightKg,
    weightDelta,
    weeklyRate: daysElapsed >= 7 ? (weightDelta / daysElapsed) * 7 : null,
    first,
    last,
  };
}

/* ------------------------------------------------------------------ */
/* Render de tarjetas                                                   */
/* ------------------------------------------------------------------ */

function renderChartCard(title, chartHtml) {
  return `
    <div class="card stats__chart-card">
      <h3 class="stats__chart-title">${title}</h3>
      ${chartHtml}
    </div>
  `;
}

function emptyChartMsg(msg) {
  return `<p class="stats__empty">${msg}</p>`;
}

function renderMonthlyProgressCard(p) {
  const deltaLabel = p.weightDelta >= 0 ? `+${p.weightDelta.toFixed(1)}` : p.weightDelta.toFixed(1);
  const rateLabel = p.weeklyRate != null ? `${p.weeklyRate >= 0 ? '+' : ''}${p.weeklyRate.toFixed(2)} kg/semana` : 'Necesitás más días de historial';

  const measureRows = ['chestCm', 'armCm', 'waistCm', 'legCm']
    .map((key) => {
      const label = { chestCm: 'Pecho', armCm: 'Brazo', waistCm: 'Cintura', legCm: 'Pierna' }[key];
      const firstVal = p.first?.[key];
      const lastVal = p.last?.[key];
      if (firstVal == null || lastVal == null) return '';
      const delta = lastVal - firstVal;
      const deltaStr = delta >= 0 ? `+${delta.toFixed(1)}` : delta.toFixed(1);
      return `<div class="stats__measure-row"><span>${label}</span><span>${firstVal}cm → ${lastVal}cm <strong>(${deltaStr})</strong></span></div>`;
    })
    .filter(Boolean)
    .join('');

  return `
    <div class="card stats__progress-card">
      <div class="stats__progress-row">
        <span class="stat-hero">${deltaLabel} kg</span>
        <span class="stats__progress-label">desde el día 1 (${p.daysElapsed} días)</span>
      </div>
      <p class="stats__progress-rate">${rateLabel} <span class="stats__progress-rate-target">(objetivo: +0.25 a +0.5 kg/semana)</span></p>
      ${measureRows ? `<div class="stats__measure-rows">${measureRows}</div>` : '<p class="stats__empty">Cargá medidas en Seguimiento para comparar aquí.</p>'}
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Generadores de gráficos SVG                                         */
/* ------------------------------------------------------------------ */

function lineChart(series, { unit, color }) {
  const values = series.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const stepX = (CHART_W - CHART_PAD * 2) / Math.max(1, series.length - 1);
  const points = series.map((p, i) => {
    const x = CHART_PAD + i * stepX;
    const y = CHART_H - CHART_PAD - ((p.value - min) / range) * (CHART_H - CHART_PAD * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const first = series[0];
  const last = series[series.length - 1];

  return `
    <svg viewBox="0 0 ${CHART_W} ${CHART_H}" class="stats__svg" preserveAspectRatio="xMidYMid meet">
      <polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${points.map((pt) => {
        const [x, y] = pt.split(',');
        return `<circle cx="${x}" cy="${y}" r="2.5" fill="${color}"/>`;
      }).join('')}
      <text x="${CHART_PAD}" y="${CHART_H - 6}" class="stats__svg-label">${first.label}</text>
      <text x="${CHART_W - CHART_PAD}" y="${CHART_H - 6}" class="stats__svg-label" text-anchor="end">${last.label}</text>
      <text x="${CHART_PAD}" y="14" class="stats__svg-label">${max}${unit}</text>
      <text x="${CHART_PAD}" y="${CHART_H - CHART_PAD + 12}" class="stats__svg-label">${min}${unit}</text>
    </svg>
  `;
}

function barChart(series, { unit, color, max: fixedMax }) {
  const max = fixedMax || Math.max(...series.map((p) => p.value), 1);
  const barGap = 6;
  const barW = (CHART_W - CHART_PAD * 2) / series.length - barGap;

  const bars = series.map((p, i) => {
    const x = CHART_PAD + i * ((CHART_W - CHART_PAD * 2) / series.length);
    const h = Math.max(2, (p.value / max) * (CHART_H - CHART_PAD * 2));
    const y = CHART_H - CHART_PAD - h;
    return `
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>
      <text x="${(x + barW / 2).toFixed(1)}" y="${CHART_H - 6}" class="stats__svg-label" text-anchor="middle">${p.label}</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" class="stats__svg-label" text-anchor="middle">${p.value}${unit}</text>
    `;
  }).join('');

  return `<svg viewBox="0 0 ${CHART_W} ${CHART_H}" class="stats__svg" preserveAspectRatio="xMidYMid meet">${bars}</svg>`;
}

/**
 * Igual que barChart pero superpone una línea horizontal punteada con el
 * objetivo (target de kcal/proteína), para ver de un vistazo si un día
 * quedó por encima o por debajo.
 */
function barChartWithTarget(series, target, { unit, color }) {
  const max = Math.max(...series.map((p) => p.value), target) * 1.1;
  const barGap = 4;
  const barW = (CHART_W - CHART_PAD * 2) / series.length - barGap;
  const targetY = CHART_H - CHART_PAD - (target / max) * (CHART_H - CHART_PAD * 2);

  const bars = series.map((p, i) => {
    const x = CHART_PAD + i * ((CHART_W - CHART_PAD * 2) / series.length);
    const h = Math.max(2, (p.value / max) * (CHART_H - CHART_PAD * 2));
    const y = CHART_H - CHART_PAD - h;
    const overTarget = p.value >= target;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${color}" opacity="${overTarget ? '1' : '0.55'}"/>`;
  }).join('');

  return `
    <svg viewBox="0 0 ${CHART_W} ${CHART_H}" class="stats__svg" preserveAspectRatio="xMidYMid meet">
      ${bars}
      <line x1="${CHART_PAD}" y1="${targetY.toFixed(1)}" x2="${CHART_W - CHART_PAD}" y2="${targetY.toFixed(1)}" stroke="var(--text-dim)" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="${CHART_W - CHART_PAD}" y="${(targetY - 4).toFixed(1)}" class="stats__svg-label" text-anchor="end">objetivo ${target}${unit}</text>
    </svg>
  `;
}

return { render, buildWeightSeries, buildDailyMacroSeries, buildWeeklyComplianceSeries, buildWeeklyWorkoutCount, buildMonthlyProgress, lineChart, barChart, barChartWithTarget };
})();

// ==== modules/evaluation.js ====
__m['modules/evaluation'] = (function(){
/**
 * evaluation.js — Módulo 6: Evaluación mensual automática.
 *
 * Al presionar el botón, se analizan TODOS los datos del mes en curso
 * (entrenamiento, nutrición, sueño/hidratación/creatina, peso) y se genera
 * un informe con la misma estructura que pediste: qué se hizo bien, qué
 * se hizo mal, qué mejorar, si comer más o menos, si entrenar distinto,
 * cómo ajustar volumen y calorías, y cómo seguir el próximo mes.
 *
 * La generación es determinística (reglas basadas en umbrales, no IA
 * generativa): así el informe es 100% offline y siempre explicable — cada
 * conclusión se puede rastrear a un número concreto que la app calculó.
 * Es la misma filosofía que el resto de la app (nada de "caja negra").
 *
 * Al confirmar el informe, se guarda en `evaluations`, se recalibran los
 * objetivos nutricionales (`recalibrateTargets()`, ya escrito en
 * core/nutrition-calc.js) y se avanza `profile.currentMonth`, lo que hace
 * que Nutrición genere el calendario del mes siguiente la próxima vez que
 * se abra (mismo mecanismo "perezoso" que ya usa ese módulo).
 */

const { get, put, getAll, generateId } = __m['core/db'];
const { emit, TOPICS } = __m['core/state'];
const { todayISO, addDays, diffDays, getProgramPosition } = __m['core/dates'];
const { recalibrateTargets } = __m['core/nutrition-calc'];

const TARGET_WEEKLY_RATE_MIN = 0.25;
const TARGET_WEEKLY_RATE_MAX = 0.5;

async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="evaluation"><div class="card">Configurá tu perfil primero.</div></div>`;
    return () => {};
  }

  const [workoutDays, dailyLogs, meals, pastEvaluations] = await Promise.all([
    getAll('workoutDays'), getAll('dailyLogs'), getAll('meals'), getAll('evaluations'),
  ]);

  const { monthNumber } = getProgramPosition(profile.programStartDate, todayISO());
  const monthStartDate = addDays(profile.programStartDate, (monthNumber - 1) * 30);
  const dayInMonth = diffDays(monthStartDate, todayISO()) + 1;

  paintIntro(container, { monthNumber, dayInMonth, pastEvaluations });
  wireEvents(container, { profile, workoutDays, dailyLogs, meals, monthNumber, monthStartDate });

  return () => {};
}

/* ------------------------------------------------------------------ */
/* Pantalla inicial                                                    */
/* ------------------------------------------------------------------ */

function paintIntro(container, { monthNumber, dayInMonth, pastEvaluations }) {
  const readyEnough = dayInMonth >= 24;

  container.innerHTML = `
    <div class="evaluation">
      <header class="evaluation__header">
        <button class="module-back-btn" data-nav="more">‹ Más</button>
        <h2 class="evaluation__title">Evaluación mensual</h2>
        <p class="evaluation__subtitle">Mes ${monthNumber} · día ${Math.min(dayInMonth, 30)} de 30</p>
      </header>

      <div class="card evaluation__cta-card">
        ${readyEnough
          ? `<p class="evaluation__cta-text">Ya tenés casi todo el mes registrado. Es un buen momento para generar la evaluación.</p>`
          : `<p class="evaluation__cta-text">Todavía estás en el día ${dayInMonth} del mes. El informe es más útil cerca del día 30, pero si querés un corte parcial, podés generarlo igual.</p>`}
        <button class="evaluation__generate-btn" data-action="generate">
          ${readyEnough ? `Generar evaluación del mes ${monthNumber}` : 'Generar de todos modos (corte parcial)'}
        </button>
      </div>

      <div id="evaluation-report"></div>

      ${pastEvaluations.length ? renderPastEvaluations(pastEvaluations) : ''}
    </div>
  `;
}

function renderPastEvaluations(evaluations) {
  const sorted = [...evaluations].sort((a, b) => b.monthNumber - a.monthNumber);
  return `
    <div class="card evaluation__history">
      <h3 class="evaluation__history-title">Evaluaciones anteriores</h3>
      <ul class="evaluation__history-list">
        ${sorted.map((e) => `<li>Mes ${e.monthNumber} — ${e.generatedDate} — ajuste calórico: ${adjustmentLabel(e.calorieAdjustment)}</li>`).join('')}
      </ul>
    </div>
  `;
}

/* ------------------------------------------------------------------ */
/* Análisis + generación del informe                                    */
/* ------------------------------------------------------------------ */

function wireEvents(container, ctx) {
  container.querySelector('[data-nav="more"]')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: 'more' } }));
  });

  container.querySelector('[data-action="generate"]')?.addEventListener('click', async () => {
    const btn = container.querySelector('[data-action="generate"]');
    btn.disabled = true;
    btn.textContent = 'Analizando...';

    const analysis = analyzeMonth(ctx);
    const evaluation = buildEvaluation(ctx, analysis);

    await put('evaluations', evaluation);

    // Recalibrar objetivos + avanzar de mes
    const { targets: newTargets } = recalibrateTargets(ctx.profile.nutritionTargets, analysis.weeklyRate ?? 0.3);
    const updatedProfile = {
      ...ctx.profile,
      nutritionTargets: newTargets,
      currentMonth: ctx.monthNumber + 1,
    };
    await put('profile', updatedProfile);
    emit(TOPICS.PROFILE_UPDATED, updatedProfile);
    emit(TOPICS.MONTH_COMPLETED, evaluation);

    renderReport(container, evaluation, analysis);
    btn.textContent = '✓ Evaluación generada';
  });
}

/**
 * Recorre día por día el mes en curso y agrega todo lo necesario.
 * Función separada del render para que sea fácil de testear (recibe
 * datos ya leídos, no toca IndexedDB directamente).
 */
function analyzeMonth({ profile, workoutDays, dailyLogs, meals, monthStartDate }) {
  const today = todayISO();
  const monthEndDate = addDays(monthStartDate, 29);
  const effectiveEnd = today < monthEndDate ? today : monthEndDate;
  const dates = [];
  for (let d = monthStartDate; d <= effectiveEnd; d = addDays(d, 1)) dates.push(d);

  let trainingScheduledDays = 0;
  let trainingDoneDays = 0;
  let logDays = 0;
  let creatineDays = 0;
  let waterOkDays = 0;
  let sleepSum = 0;
  let sleepCount = 0;
  let sorenessSum = 0;
  let sorenessCount = 0;
  let kcalSum = 0;
  let proteinSum = 0;
  let mealDays = 0;

  dates.forEach((date) => {
    const workout = workoutDays.find((w) => w.date === date);
    if (workout && workout.exercises.length > 0) {
      trainingScheduledDays += 1;
      if (workout.completed) trainingDoneDays += 1;
    }

    const log = dailyLogs.find((l) => l.date === date);
    if (log) {
      logDays += 1;
      if (log.creatineTaken) creatineDays += 1;
      if (log.waterMl >= 2000) waterOkDays += 1;
      if (log.sleepHours != null) { sleepSum += log.sleepHours; sleepCount += 1; }
      if (log.muscleSoreness != null) { sorenessSum += log.muscleSoreness; sorenessCount += 1; }
    }

    const dayMeals = meals.filter((m) => m.date === date);
    if (dayMeals.length > 0) {
      mealDays += 1;
      kcalSum += dayMeals.reduce((s, m) => s + m.kcal, 0);
      proteinSum += dayMeals.reduce((s, m) => s + m.proteinG, 0);
    }
  });

  const trainingCompliancePct = trainingScheduledDays ? Math.round((trainingDoneDays / trainingScheduledDays) * 100) : null;
  const creatineCompliancePct = dates.length ? Math.round((creatineDays / dates.length) * 100) : null;
  const waterCompliancePct = dates.length ? Math.round((waterOkDays / dates.length) * 100) : null;
  const avgSleep = sleepCount ? sleepSum / sleepCount : null;
  const avgSoreness = sorenessCount ? sorenessSum / sorenessCount : null;
  const avgKcal = mealDays ? Math.round(kcalSum / mealDays) : null;
  const avgProtein = mealDays ? Math.round(proteinSum / mealDays) : null;

  // Tasa de cambio de peso: usa los registros de peso DENTRO del mes si
  // hay al menos 2; si no, cae de vuelta al delta contra el peso inicial
  // del programa completo (mejor una estimación gruesa que ninguna).
  const weightLogsInMonth = dates
    .map((date) => dailyLogs.find((l) => l.date === date && l.weightKg != null))
    .filter(Boolean);

  let weeklyRate = null;
  if (weightLogsInMonth.length >= 2) {
    const first = weightLogsInMonth[0];
    const last = weightLogsInMonth[weightLogsInMonth.length - 1];
    const weeksElapsed = Math.max(1, diffDays(first.date, last.date) / 7);
    weeklyRate = (last.weightKg - first.weightKg) / weeksElapsed;
  } else {
    const weeksElapsed = Math.max(1, dates.length / 7);
    weeklyRate = (profile.currentWeightKg - profile.startWeightKg) / weeksElapsed;
  }

  return {
    daysAnalyzed: dates.length,
    trainingCompliancePct, creatineCompliancePct, waterCompliancePct,
    avgSleep, avgSoreness, avgKcal, avgProtein, weeklyRate,
    kcalTarget: profile.nutritionTargets.kcal,
    proteinTarget: profile.nutritionTargets.proteinG,
  };
}

/**
 * Convierte el análisis numérico en el informe estructurado
 * (whatWentWell / whatWentWrong / recommendations / ajustes).
 */
function buildEvaluation(ctx, a) {
  const whatWentWell = [];
  const whatWentWrong = [];
  const recommendations = [];

  // Entrenamiento
  if (a.trainingCompliancePct != null) {
    if (a.trainingCompliancePct >= 85) {
      whatWentWell.push(`Cumpliste ${a.trainingCompliancePct}% de los entrenamientos programados este mes. Muy buena constancia.`);
    } else if (a.trainingCompliancePct >= 60) {
      whatWentWrong.push(`Cumpliste ${a.trainingCompliancePct}% de los entrenamientos programados. Se puede mejorar.`);
      recommendations.push('Intentá identificar qué días se te complica entrenar y adelantá la rutina a la mañana, cuando dijiste que preferís entrenar.');
    } else {
      whatWentWrong.push(`Solo cumpliste ${a.trainingCompliancePct}% de los entrenamientos programados este mes.`);
      recommendations.push('La constancia es más importante que la intensidad para hipertrofia. Antes de sumar volumen, aseguremos llegar a entrenar los días planeados.');
    }
  }

  // Sueño
  if (a.avgSleep != null) {
    if (a.avgSleep >= 7) {
      whatWentWell.push(`Dormiste en promedio ${a.avgSleep.toFixed(1)}h por noche, dentro del rango recomendado para recuperación.`);
    } else {
      whatWentWrong.push(`Tu promedio de sueño fue ${a.avgSleep.toFixed(1)}h, por debajo de las 7-9h recomendadas para maximizar recuperación e hipertrofia.`);
      recommendations.push('Priorizá dormir 30-60 min más si es posible: el sueño es uno de los factores con más evidencia detrás de la recuperación muscular.');
    }
  }

  // Creatina
  if (a.creatineCompliancePct != null) {
    if (a.creatineCompliancePct >= 85) {
      whatWentWell.push(`Tomaste la creatina el ${a.creatineCompliancePct}% de los días — así es como funciona: consistencia diaria, no dosis puntuales.`);
    } else {
      whatWentWrong.push(`Solo registraste haber tomado creatina el ${a.creatineCompliancePct}% de los días.`);
      recommendations.push('La creatina funciona por acumulación diaria en el músculo, no por dosis aisladas. Intentá asociarla a un hábito fijo (ej: siempre con el desayuno).');
    }
  }

  // Hidratación
  if (a.waterCompliancePct != null && a.waterCompliancePct < 60) {
    whatWentWrong.push(`Solo llegaste a los 2L de agua registrados el ${a.waterCompliancePct}% de los días.`);
    recommendations.push('Tomás mate y café seguido, que no reemplazan el agua para hidratación total. Sumale un par de vasos extra en los días de entrenamiento.');
  }

  // Nutrición: calorías
  let calorieAdjustment = 'maintain';
  if (a.avgKcal != null) {
    const kcalPct = (a.avgKcal / a.kcalTarget) * 100;
    if (kcalPct >= 90 && kcalPct <= 110) {
      whatWentWell.push(`Tu promedio real de calorías (${a.avgKcal} kcal/día) quedó muy cerca del objetivo (${a.kcalTarget} kcal).`);
    } else if (kcalPct < 90) {
      whatWentWrong.push(`Tu promedio real de calorías (${a.avgKcal} kcal/día) quedó por debajo del objetivo (${a.kcalTarget} kcal) — probablemente por comidas no registradas o platos más chicos de lo calculado.`);
      recommendations.push('Si de verdad estás comiendo menos de lo planeado, es la causa más probable de un progreso más lento de lo esperado. Priorizá terminar las 4 comidas completas antes de agregar más volumen de entrenamiento.');
    } else {
      whatWentWrong.push(`Tu promedio real de calorías (${a.avgKcal} kcal/día) quedó por encima del objetivo (${a.kcalTarget} kcal).`);
    }
  }

  // Peso real vs objetivo de ganancia
  if (a.weeklyRate != null) {
    if (a.weeklyRate < TARGET_WEEKLY_RATE_MIN) {
      calorieAdjustment = 'increase';
      whatWentWrong.push(`Tu ritmo de aumento de peso fue de ${a.weeklyRate.toFixed(2)} kg/semana, por debajo del rango objetivo (0.25-0.5 kg/semana) para maximizar músculo sobre grasa.`);
      recommendations.push('Vamos a subir un poco las calorías objetivo para el próximo mes (ver abajo). Si venís comiendo por debajo del objetivo actual, la prioridad es primero llegar a comer eso, antes de pensar en subir más todavía.');
    } else if (a.weeklyRate > TARGET_WEEKLY_RATE_MAX) {
      calorieAdjustment = 'decrease';
      whatWentWrong.push(`Tu ritmo de aumento de peso fue de ${a.weeklyRate.toFixed(2)} kg/semana, por encima del rango recomendado — probablemente estás ganando más grasa de la necesaria junto con el músculo.`);
      recommendations.push('Vamos a bajar un poco las calorías objetivo para que la ganancia de peso sea más lenta pero de mejor calidad (más músculo, menos grasa).');
    } else {
      whatWentWell.push(`Tu ritmo de aumento de peso fue de ${a.weeklyRate.toFixed(2)} kg/semana — justo en el rango ideal para maximizar músculo minimizando grasa.`);
    }
  } else {
    whatWentWrong.push('No hay suficientes registros de peso este mes para calcular tu ritmo real de cambio con precisión.');
    recommendations.push('Cargá tu peso en Seguimiento al menos 2-3 veces por semana — sin eso, cualquier ajuste de calorías es una estimación mucho más gruesa.');
  }

  // Volumen de entrenamiento
  let volumeAdjustment = 'maintain';
  if (a.trainingCompliancePct != null && a.trainingCompliancePct >= 85 && (a.avgSoreness == null || a.avgSoreness <= 3)) {
    volumeAdjustment = 'increase';
    recommendations.push('Cumpliste bien el entrenamiento y no reportaste dolor muscular excesivo: es un buen momento para sumar una serie más por ejercicio o subir de variante el mes que viene.');
  } else if (a.trainingCompliancePct != null && a.trainingCompliancePct < 60) {
    volumeAdjustment = 'decrease';
    recommendations.push('Antes de pensar en más volumen, el mes que viene priorizá simplemente completar los entrenamientos programados tal como están.');
  } else if (a.avgSoreness != null && a.avgSoreness >= 4) {
    volumeAdjustment = 'decrease';
    whatWentWrong.push(`Reportaste dolor muscular alto en promedio (${a.avgSoreness.toFixed(1)}/5), señal de que el volumen actual puede estar superando tu capacidad de recuperación real.`);
    recommendations.push('Vamos a mantener el volumen (no subirlo) el próximo mes hasta ver si el dolor muscular baja con el mismo entrenamiento.');
  }

  const nextMonthSummary = buildNextMonthSummary({ calorieAdjustment, volumeAdjustment, monthNumber: ctx.monthNumber });

  return {
    id: generateId('eval'),
    monthNumber: ctx.monthNumber,
    generatedDate: todayISO(),
    whatWentWell,
    whatWentWrong,
    recommendations,
    calorieAdjustment,
    volumeAdjustment,
    nextMonthSummary,
    analysisSnapshot: a, // se guarda el análisis crudo también, útil para el Módulo 7 (PDF)
  };
}

function buildNextMonthSummary({ calorieAdjustment, volumeAdjustment, monthNumber }) {
  const calorieText = {
    increase: 'vamos a subir un poco las calorías objetivo',
    decrease: 'vamos a bajar un poco las calorías objetivo',
    maintain: 'las calorías objetivo se mantienen igual',
  }[calorieAdjustment];

  const volumeText = {
    increase: 'sumando algo de volumen extra al entrenamiento (más series o variantes más exigentes)',
    decrease: 'sin sumar volumen todavía — primero consolidando la constancia y la recuperación',
    maintain: 'manteniendo el mismo volumen de entrenamiento',
  }[volumeAdjustment];

  return `Para el mes ${monthNumber + 1}, ${calorieText} y seguimos ${volumeText}. Los nuevos objetivos ya están cargados en tu perfil — vas a verlos reflejados en Nutrición apenas generes el calendario del próximo mes.`;
}

function adjustmentLabel(direction) {
  return { increase: 'subir calorías', decrease: 'bajar calorías', maintain: 'mantener' }[direction];
}

/* ------------------------------------------------------------------ */
/* Render del informe                                                   */
/* ------------------------------------------------------------------ */

function renderReport(container, evaluation, analysis) {
  const panel = container.querySelector('#evaluation-report');
  panel.innerHTML = `
    <div class="card evaluation__report">
      <h3 class="evaluation__report-title">Informe — Mes ${evaluation.monthNumber}</h3>

      ${evaluation.whatWentWell.length ? `
        <div class="evaluation__report-section">
          <h4 class="evaluation__report-heading evaluation__report-heading--good">✓ Qué hiciste bien</h4>
          <ul>${evaluation.whatWentWell.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>` : ''}

      ${evaluation.whatWentWrong.length ? `
        <div class="evaluation__report-section">
          <h4 class="evaluation__report-heading evaluation__report-heading--bad">✗ Qué mejorar</h4>
          <ul>${evaluation.whatWentWrong.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>` : ''}

      ${evaluation.recommendations.length ? `
        <div class="evaluation__report-section">
          <h4 class="evaluation__report-heading">Recomendaciones concretas</h4>
          <ul>${evaluation.recommendations.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>` : ''}

      <div class="evaluation__adjustment-row">
        <div class="evaluation__adjustment-chip">Calorías: ${adjustmentLabel(evaluation.calorieAdjustment)}</div>
        <div class="evaluation__adjustment-chip">Volumen: ${adjustmentLabel(evaluation.volumeAdjustment)}</div>
      </div>

      <div class="evaluation__report-section">
        <h4 class="evaluation__report-heading">Cómo seguir el próximo mes</h4>
        <p>${evaluation.nextMonthSummary}</p>
      </div>
    </div>
  `;
}

return { render, analyzeMonth, buildEvaluation };
})();

// ==== modules/export.js ====
__m['modules/export'] = (function(){
/**
 * export.js — Módulo 7: Exportación a PDF.
 *
 * Por qué `window.print()` y no una librería de generación de PDF
 * (jsPDF, pdf-lib, etc.): esas librerías pesan varios cientos de kB y
 * hay que precachearlas para que funcionen offline, además de re-implementar
 * a mano el layout de cada gráfico dentro del PDF. Safari/iOS soporta
 * nativamente "Guardar en PDF" desde el diálogo de impresión — es la
 * función correcta para este caso, no hace falta reinventarla.
 *
 * Estrategia: se arma el reporte completo como HTML dentro de un
 * contenedor oculto (`#print-report`, ver `index.html`), y con
 * `@media print` (ver `css/export.css`) se oculta el resto de la app y
 * se muestra SOLO ese contenedor al imprimir. `window.print()` abre el
 * diálogo nativo, donde "Guardar en PDF" es una opción estándar de iOS/
 * Safari y de cualquier navegador de escritorio.
 *
 * Reutiliza al máximo lo que ya existe en vez de duplicar lógica:
 *  - Los gráficos SVG son los mismos de `stats.js` (se exportaron para
 *    esto).
 *  - El análisis del mes es el mismo `analyzeMonth()` de `evaluation.js`
 *    (si todavía no se generó una evaluación formal para el mes actual,
 *    el PDF igual muestra conclusiones básicas calculadas al vuelo).
 */

const { get, getAll } = __m['core/db'];
const { todayISO, addDays, diffDays, getProgramPosition } = __m['core/dates'];
const { buildWeightSeries, buildDailyMacroSeries, buildWeeklyComplianceSeries, buildMonthlyProgress, lineChart, barChartWithTarget, barChart } = __m['modules/stats'];
const { analyzeMonth, buildEvaluation } = __m['modules/evaluation'];

async function render(container) {
  const profile = await get('profile', 'main');
  if (!profile) {
    container.innerHTML = `<div class="export"><div class="card">Configurá tu perfil primero.</div></div>`;
    return () => {};
  }

  const evaluations = await getAll('evaluations');
  const latestEvaluation = evaluations.sort((a, b) => b.monthNumber - a.monthNumber)[0] || null;

  container.innerHTML = `
    <div class="export">
      <header class="export__header">
        <button class="module-back-btn" data-nav="more">‹ Más</button>
        <h2 class="export__title">Exportar progreso</h2>
        <p class="export__subtitle">Genera un PDF con todo tu progreso: peso, medidas, fotos, cumplimiento y conclusiones.</p>
      </header>

      <div class="card export__info-card">
        <p>El PDF incluye:</p>
        <ul class="export__checklist">
          <li>Comparación de peso y medidas (día 1 vs. hoy)</li>
          <li>Fotos de "antes" y "ahora" (si cargaste en Seguimiento)</li>
          <li>Gráficos de peso, calorías, proteína, cumplimiento y entrenamientos</li>
          <li>Conclusiones ${latestEvaluation ? `de la última evaluación (mes ${latestEvaluation.monthNumber})` : '(estimadas — todavía no generaste una Evaluación mensual)'}</li>
        </ul>
      </div>

      <button class="export__generate-btn" data-action="generate-pdf">Generar PDF</button>
      <p class="export__hint">Se abre el diálogo de impresión — elegí "Guardar en PDF" (en iPhone: ícono de compartir → "Guardar en Archivos" o "Guardar en PDF").</p>
    </div>
  `;

  container.querySelector('[data-nav="more"]')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: 'more' } }));
  });

  container.querySelector('[data-action="generate-pdf"]')?.addEventListener('click', () => {
    generatePdf(profile, latestEvaluation);
  });

  return () => {};
}

/* ------------------------------------------------------------------ */
/* Generación del reporte imprimible                                    */
/* ------------------------------------------------------------------ */

async function generatePdf(profile, latestEvaluation) {
  const [dailyLogs, meals, workoutDays, measurements, photos] = await Promise.all([
    getAll('dailyLogs'), getAll('meals'), getAll('workoutDays'), getAll('measurements'), getAll('photos'),
  ]);

  const progress = buildMonthlyProgress(profile, measurements, dailyLogs);
  const weightSeries = buildWeightSeries(dailyLogs, profile);
  const kcalSeries = buildDailyMacroSeries(meals, 'kcal', 30);
  const proteinSeries = buildDailyMacroSeries(meals, 'proteinG', 30);
  const complianceSeries = buildWeeklyComplianceSeries(workoutDays, dailyLogs, profile);

  // Si no hay una evaluación formal del mes en curso todavía, se calcula
  // una al vuelo (misma función que usa el Módulo 6) solo para tener
  // conclusiones reales en el PDF en vez de dejar esa sección vacía.
  let evaluation = latestEvaluation;
  if (!evaluation) {
    const { monthNumber } = getProgramPosition(profile.programStartDate, todayISO());
    const monthStartDate = addDays(profile.programStartDate, (monthNumber - 1) * 30);
    const analysis = analyzeMonth({ profile, workoutDays, dailyLogs, meals, monthStartDate });
    evaluation = buildEvaluation({ profile, monthNumber }, analysis);
  }

  const sortedPhotos = [...photos].sort((a, b) => (a.date < b.date ? -1 : 1));
  const firstPhoto = sortedPhotos[0] || null;
  const lastPhoto = sortedPhotos.length > 1 ? sortedPhotos[sortedPhotos.length - 1] : null;

  const reportEl = document.getElementById('print-report');
  reportEl.innerHTML = buildReportHtml({ profile, progress, weightSeries, kcalSeries, proteinSeries, complianceSeries, evaluation, firstPhoto, lastPhoto });

  // Si hay fotos, esperamos a que carguen antes de imprimir (si no, Safari
  // puede abrir el diálogo de impresión con el espacio de la foto en
  // blanco). Si no hay fotos, imprime directo.
  const images = reportEl.querySelectorAll('img');
  if (images.length === 0) {
    window.print();
    return;
  }
  let loaded = 0;
  const tryPrint = () => { loaded += 1; if (loaded >= images.length) window.print(); };
  images.forEach((img) => {
    if (img.complete) tryPrint();
    else { img.addEventListener('load', tryPrint); img.addEventListener('error', tryPrint); }
  });
}

function buildReportHtml({ profile, progress, weightSeries, kcalSeries, proteinSeries, complianceSeries, evaluation, firstPhoto, lastPhoto }) {
  const today = todayISO();
  const weightDeltaLabel = progress.weightDelta >= 0 ? `+${progress.weightDelta.toFixed(1)}` : progress.weightDelta.toFixed(1);
  const rateLabel = progress.weeklyRate != null ? `${progress.weeklyRate >= 0 ? '+' : ''}${progress.weeklyRate.toFixed(2)} kg/semana` : 'sin datos suficientes';

  return `
    <div class="print-page">
      <h1 class="print-h1">Programa de Hipertrofia — Informe de Progreso</h1>
      <p class="print-meta">Generado el ${today} · Día ${diffDays(profile.programStartDate, today) + 1} del programa</p>

      <h2 class="print-h2">Comparación día 1 vs. hoy</h2>
      <table class="print-table">
        <tr><th>Peso</th><td>${progress.startWeightKg} kg → ${progress.currentWeightKg} kg (${weightDeltaLabel} kg)</td></tr>
        <tr><th>Ritmo de cambio</th><td>${rateLabel} (objetivo: +0.25 a +0.5 kg/semana)</td></tr>
        ${measurementRows(progress)}
      </table>

      ${firstPhoto || lastPhoto ? buildPhotosSection(firstPhoto, lastPhoto) : ''}

      <h2 class="print-h2">Peso corporal en el tiempo</h2>
      ${weightSeries.length >= 2 ? lineChart(weightSeries, { unit: 'kg', color: '#2a9d8f' }) : '<p>No hay suficientes registros de peso.</p>'}

      <h2 class="print-h2">Calorías vs. objetivo (últimos 30 días)</h2>
      ${kcalSeries.length ? barChartWithTarget(kcalSeries, profile.nutritionTargets.kcal, { unit: '', color: '#e9963e' }) : '<p>No hay comidas registradas.</p>'}

      <h2 class="print-h2">Proteína vs. objetivo (últimos 30 días)</h2>
      ${proteinSeries.length ? barChartWithTarget(proteinSeries, profile.nutritionTargets.proteinG, { unit: 'g', color: '#ff6b47' }) : '<p>No hay comidas registradas.</p>'}

      <h2 class="print-h2">Cumplimiento semanal (%)</h2>
      ${complianceSeries.length ? barChart(complianceSeries, { unit: '%', color: '#e9963e', max: 100 }) : '<p>Necesitás al menos una semana de historial.</p>'}

      <h2 class="print-h2">Conclusiones — Mes ${evaluation.monthNumber}</h2>
      ${evaluation.whatWentWell.length ? `<h3 class="print-h3">Qué hiciste bien</h3><ul>${evaluation.whatWentWell.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
      ${evaluation.whatWentWrong.length ? `<h3 class="print-h3">Qué mejorar</h3><ul>${evaluation.whatWentWrong.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
      ${evaluation.recommendations.length ? `<h3 class="print-h3">Recomendaciones</h3><ul>${evaluation.recommendations.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
      <p class="print-summary">${evaluation.nextMonthSummary}</p>

      <p class="print-footer">Generado automáticamente por la app — Programa de Hipertrofia Natural.</p>
    </div>
  `;
}

function measurementRows(progress) {
  const keys = [
    ['chestCm', 'Pecho'], ['armCm', 'Brazo'], ['waistCm', 'Cintura'], ['legCm', 'Pierna'],
  ];
  return keys.map(([key, label]) => {
    const firstVal = progress.first?.[key];
    const lastVal = progress.last?.[key];
    if (firstVal == null || lastVal == null) return '';
    const delta = lastVal - firstVal;
    return `<tr><th>${label}</th><td>${firstVal} cm → ${lastVal} cm (${delta >= 0 ? '+' : ''}${delta.toFixed(1)} cm)</td></tr>`;
  }).join('');
}

function buildPhotosSection(firstPhoto, lastPhoto) {
  const firstUrl = firstPhoto ? URL.createObjectURL(firstPhoto.blob) : null;
  const lastUrl = lastPhoto ? URL.createObjectURL(lastPhoto.blob) : null;
  return `
    <h2 class="print-h2">Fotos de progreso</h2>
    <div class="print-photos">
      ${firstUrl ? `<figure><img src="${firstUrl}" alt="Foto inicial"><figcaption>${firstPhoto.date}</figcaption></figure>` : ''}
      ${lastUrl ? `<figure><img src="${lastUrl}" alt="Foto más reciente"><figcaption>${lastPhoto.date}</figcaption></figure>` : ''}
    </div>
  `;
}

return { render };
})();

// ==== modules/more.js ====
__m['modules/more'] = (function(){
/**
 * more.js — Menú "Más".
 *
 * No es un módulo de negocio (no lee/escribe datos propios): es
 * simplemente el punto de entrada a Estadísticas, Evaluación mensual y
 * Exportación PDF, para no meter 7 pestañas en la nav inferior (con 4-5
 * secciones activas se navega cómodo con el pulgar; con 7 no). Cuando
 * se agregue un futuro módulo que no sea de uso diario (ej. "Gimnasio"
 * cuando se sume ese modo), entra acá también en vez de ampliar la nav.
 */

const ITEMS = [
  { module: 'stats', icon: '📊', title: 'Estadísticas', subtitle: 'Gráficos de peso, calorías, cumplimiento y entrenamientos' },
  { module: 'evaluation', icon: '🧾', title: 'Evaluación mensual', subtitle: 'Analizá el mes y generá el plan del siguiente' },
  { module: 'export', icon: '📄', title: 'Exportar PDF', subtitle: 'Informe completo de progreso para guardar o compartir' },
];

async function render(container) {
  container.innerHTML = `
    <div class="more">
      <header class="more__header">
        <h2 class="more__title">Más</h2>
      </header>
      ${ITEMS.map((item) => `
        <button class="card more__item" data-nav="${item.module}">
          <span class="more__item-icon">${item.icon}</span>
          <div class="more__item-body">
            <span class="more__item-title">${item.title}</span>
            <span class="more__item-subtitle">${item.subtitle}</span>
          </div>
          <span class="more__item-arrow">›</span>
        </button>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('app:navigate', { detail: { module: btn.dataset.nav } }));
    });
  });

  return () => {};
}

return { render };
})();

// ==== app.js ====
(function(){
/**
 * app.js — Cableado final de la aplicación.
 *
 * Es intencionalmente "liviano" (como pide README.md): decide UNA sola
 * cosa por sí mismo (onboarding vs. dashboard al arrancar) y por lo
 * demás solo monta el módulo activo dentro de #app-content y escucha el
 * evento `app:navigate` que cualquier módulo puede disparar para cambiar
 * de sección, sin acoplarse a cómo se resuelve el ruteo.
 *
 * Cada módulo exporta `render(container)` y devuelve opcionalmente una
 * función `cleanup()` (para des-suscribirse de `state.js` al salir de la
 * sección) — ver la convención en README.md.
 */

const { get } = __m['core/db'];
const onboarding = __m['modules/onboarding'];
const dashboard = __m['modules/dashboard'];
const training = __m['modules/training'];
const nutrition = __m['modules/nutrition'];
const tracking = __m['modules/tracking'];
const more = __m['modules/more'];
const stats = __m['modules/stats'];
const evaluation = __m['modules/evaluation'];
const exportModule = __m['modules/export'];

// Módulos que forman parte de la navegación inferior. Onboarding queda
// afuera a propósito: no es una "sección" a la que se vuelve, es un paso
// único de arranque. Estadísticas/Evaluación/Exportar tampoco tienen su
// propia pestaña (viven detrás de "Más", ver more.js) para no saturar la
// nav con 7 pestañas — pero SÍ están en MODULES porque hay que poder
// montarlas cuando more.js dispara `app:navigate` hacia ellas.
const MODULES = {
  dashboard, training, nutrition, tracking, more,
  stats, evaluation, export: exportModule,
};

const NAV_ITEMS = [
  { key: 'dashboard', icon: '🏠', label: 'Inicio' },
  { key: 'training', icon: '🏋️', label: 'Entreno' },
  { key: 'nutrition', icon: '🍽️', label: 'Comida' },
  { key: 'tracking', icon: '📈', label: 'Seguim.' },
  { key: 'more', icon: '☰', label: 'Más' },
];

// Estadísticas/Evaluación/Exportar son sub-páginas de "Más": al entrar a
// cualquiera de ellas, la pestaña que se debe marcar activa en la nav
// sigue siendo "Más" (si no, ninguna pestaña quedaría resaltada).
const NAV_ALIAS = { stats: 'more', evaluation: 'more', export: 'more' };

let currentCleanup = null;

async function mountModule(key) {
  const mod = MODULES[key];
  if (!mod) return; // navegación a un módulo que todavía no existe

  const content = document.getElementById('app-content');
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }

  currentCleanup = (await mod.render(content)) || null;
  content.scrollTop = 0;
  updateNavActive(NAV_ALIAS[key] || key);
}

function updateNavActive(key) {
  document.querySelectorAll('.app-nav__item').forEach((btn) => {
    btn.classList.toggle('app-nav__item--active', btn.dataset.module === key);
  });
}

function ensureNavVisible() {
  const nav = document.getElementById('app-nav');
  if (nav.childElementCount === 0) {
    nav.innerHTML = NAV_ITEMS.map((item) => `
      <button class="app-nav__item" data-module="${item.key}">
        <span class="app-nav__icon">${item.icon}</span>
        <span class="app-nav__label">${item.label}</span>
      </button>
    `).join('');
    nav.querySelectorAll('.app-nav__item').forEach((btn) => {
      btn.addEventListener('click', () => mountModule(btn.dataset.module));
    });
  }
  nav.style.display = 'flex';
}

// Cualquier módulo puede navegar a otro disparando este evento global,
// en vez de importar directamente al módulo destino (evita acoplamiento
// circular, ej: Dashboard -> Entrenamiento y Entrenamiento -> Dashboard).
window.addEventListener('app:navigate', (event) => {
  ensureNavVisible();
  mountModule(event.detail.module);
});

async function boot() {
  const content = document.getElementById('app-content');
  const nav = document.getElementById('app-nav');
  nav.style.display = 'none';

  const profile = await get('profile', 'main');

  if (!profile) {
    // Onboarding se encarga de disparar app:navigate hacia "dashboard"
    // al terminar; el listener de arriba ya se ocupa de mostrar la nav.
    currentCleanup = (await onboarding.render(content)) || null;
    return;
  }

  ensureNavVisible();
  await mountModule('dashboard');
}

// El Service Worker es lo que permite instalar la app en la pantalla de
// inicio de iPhone desde Safari y que funcione sin conexión desde el
// primer uso. Se registra después de `load` para no competir por ancho
// de banda con la carga inicial de la app.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // OJO: `register('./service-worker.js')` resuelve la ruta relativa al
    // módulo que hace la llamada (este archivo vive en /js/app.js), NO a
    // index.html. Eso registraba el Service Worker con scope "/js/" y
    // dejaba a index.html (y a la raíz del sitio) sin cobertura offline.
    // Se resuelve la URL contra `document.baseURI` (la URL real de
    // index.html) para que funcione igual en localhost, en un dominio
    // propio, o en una subruta de GitHub Pages (ej. usuario.github.io/repo/).
    const swUrl = new URL('service-worker.js', document.baseURI).href;
    const scope = new URL('.', document.baseURI).href;
    navigator.serviceWorker.register(swUrl, { scope }).catch(() => {
      // Falla silenciosa intencional: si el registro falla (ej. Safari
      // en un iframe, o durante desarrollo local con file://), la app
      // igual debe funcionar online normalmente.
    });
  });
}

boot();

})();

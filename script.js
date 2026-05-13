const excuseText = document.getElementById("excuseText");
const generateBtn = document.getElementById("generateBtn");

const sujetos = [
  "el Consejo Blanco",
  "Gandalf",
  "Aragorn",
  "un montaraz del Norte",
  "el senescal de Gondor",
  "un enano de Erebor"
];

const acciones = [
  "retraso la salida de la compania",
  "perdio los mapas del camino",
  "desvio a la escolta hacia otro sendero",
  "encendio las almenaras antes de tiempo",
  "cerro la puerta del Abismo",
  "convoco una reunion urgente"
];

const conQuien = [
  "con Frodo",
  "con Sam",
  "con Legolas",
  "con Gimli",
  "con Boromir",
  "con Elrond",
  "con Galadriel",
  "con Arwen",
  "con Eomer",
  "con Faramir",
  "con Theoden",
  "con Gollum",
  "con Saruman",
  "con Sauron",
  "con un Nazgul"
];

const causas = [
  "porque un Nazgul rondaba al amanecer",
  "porque el Anillo susurro en la niebla",
  "porque los orcos bloquearon el paso",
  "porque la luna roja anuncio peligro",
  "porque los Ents tomaron otro sendero",
  "porque la voluntad de Sauron se hizo sentir"
];

const lugares = [
  "en la Comarca",
  "en Bree",
  "en Rivendel",
  "en Moria",
  "en Lothlorien",
  "en Edoras",
  "en Minas Tirith",
  "en Osgiliath",
  "en el Abismo de Helm",
  "en Mordor",
  "en el Monte del Destino"
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generarExcusa() {
  const excusa = `${randomItem(sujetos)} ${randomItem(acciones)} ${randomItem(conQuien)} ${randomItem(causas)} ${randomItem(lugares)}.`;
  excuseText.textContent = excusa;
}

generateBtn.addEventListener("click", generarExcusa);
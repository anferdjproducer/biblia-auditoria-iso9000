/**
 * BIBLIA DE AUDITORÍA DE SISTEMAS – FAMILIA ISO 9000 (Grupo 7 – UniSalamanca)
 * Code.gs: servidor de la aplicación web (Google Apps Script + Google Sheets).
 */
const NOMBRE_HOJA = 'Fichas';
const ENCABEZADOS = [
  'Norma', 'Numeral', 'Título', 'Palabra clave', 'Etiquetas (sinónimos)',
  'Objetivo de control', 'Evidencia esperada (separar con ;)',
  'Prueba / Técnica recomendada', 'Riesgo asociado'
];

/** Publica la aplicación web. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Biblia de Auditoría – Familia ISO 9000')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Devuelve todas las fichas. Lee la hoja "Fichas"; si no existe, usa Datos.gs. */
function getFichas() {
  const hoja = obtenerHoja_();
  if (!hoja || hoja.getLastRow() < 2) return FICHAS;

  const filas = hoja.getRange(2, 1, hoja.getLastRow() - 1, ENCABEZADOS.length).getDisplayValues();
  return filas
    .filter(f => f[0] && f[3]) // requiere norma y palabra clave
    .map(f => ({
      norma: f[0], numeral: f[1], titulo: f[2], keyword: f[3], tags: f[4],
      objetivo: f[5],
      evidencia: f[6].split(';').map(s => s.trim()).filter(s => s),
      prueba: f[7], riesgo: f[8]
    }));
}

/** Crea (o restablece) la hoja "Fichas" con los datos base de Datos.gs. */
function cargarDatosEnHoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const hoja = ss.getSheetByName(NOMBRE_HOJA) || ss.insertSheet(NOMBRE_HOJA);
  hoja.clear();

  const filas = FICHAS.map(f => [
    f.norma, f.numeral, f.titulo, f.keyword, f.tags,
    f.objetivo, f.evidencia.join('; '), f.prueba, f.riesgo
  ]);

  hoja.getRange(1, 1, 1, ENCABEZADOS.length).setValues([ENCABEZADOS])
    .setFontWeight('bold').setBackground('#1e3a8a').setFontColor('#ffffff');
  hoja.getRange(2, 1, filas.length, ENCABEZADOS.length).setValues(filas)
    .setWrap(true).setVerticalAlignment('top');
  hoja.getRange(2, 2, filas.length, 1).setNumberFormat('@'); // numerales como texto
  hoja.setFrozenRows(1);
  [130, 90, 220, 170, 220, 300, 320, 320, 280].forEach((w, i) => hoja.setColumnWidth(i + 1, w));

  SpreadsheetApp.getActive().toast(filas.length + ' fichas cargadas en la hoja "' + NOMBRE_HOJA + '".', 'Biblia ISO 9000');
}

/** Menú personalizado en la hoja de cálculo. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Biblia ISO 9000')
    .addItem('Cargar / restablecer fichas', 'cargarDatosEnHoja')
    .addToUi();
}

function obtenerHoja_() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    return ss ? ss.getSheetByName(NOMBRE_HOJA) : null;
  } catch (e) {
    return null; // proyecto no vinculado a una hoja: se usan los datos de Datos.gs
  }
}

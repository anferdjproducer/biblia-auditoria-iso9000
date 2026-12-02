# Biblia de Auditoría de Sistemas – Familia ISO 9000

**UniSalamanca · Ingeniería de Sistemas · Auditoría de Sistemas · Grupo 7 – DATA BOYS**
Marco: **ISO 9001:2015, ISO 19011:2018 e ISO/IEC 90003:2018**

Aplicación web de **consulta rápida** que contiene 48 fichas técnicas con los 5 campos: norma/numeral, objetivo de control, evidencia esperada, prueba/técnica recomendada y riesgo asociado. Incluye buscador en tiempo real, índice interactivo de palabras clave y filtro por norma.

## 🔗 Aplicación desplegada
**URL:** https://script.google.com/macros/s/AKfycbyHjWHEcZNkSEfRPMsRhieCnRuxnYajmBymRPBDKKKrEmTwJAQxqS_pvgrSRk5a0V7RRw/exec

## Tecnología
Google Apps Script (servidor) + Google Sheets (base de datos de fichas) + HTML/CSS/JavaScript (interfaz).

| Archivo | Contenido |
| :--- | :--- |
| `Code.gs` | Publica la app web y lee las fichas desde la hoja "Fichas" |
| `Datos.gs` | 48 fichas base (ISO 9001, ISO 19011, ISO/IEC 90003) |
| `Index.html` | Interfaz: buscador, índice de palabras clave y fichas |
| `appsscript.json` | Configuración del proyecto (zona horaria, acceso web) |

## Instrucciones de ejecución
1. Crear una hoja de cálculo nueva en Google Sheets.
2. Ir a **Extensiones › Apps Script** y crear los archivos `Code.gs`, `Datos.gs` e `Index.html` con el contenido de este repositorio.
3. Ejecutar la función `cargarDatosEnHoja` (autorizar permisos) para crear la hoja **Fichas**.
4. **Implementar › Nueva implementación › Aplicación web** — Ejecutar como: *Yo*; Quién tiene acceso: *Cualquier persona*.
5. Abrir la URL generada.

Las fichas se pueden editar directamente en la hoja **Fichas** (evidencias separadas por `;`); la app refleja los cambios al recargar.

## Grupo 7 – DATA BOYS
**Docente:** Mauricio Javier Bertel Domínguez

**Integrantes:**
- Carlos Sneyder Melgarejo Rubio
- Andrés Fernando Mera Trejo
- Simón Esteban Hernández Rojas
- Brayan Sepúlveda Loaiza
- Luis Gabriel Rivera Paima

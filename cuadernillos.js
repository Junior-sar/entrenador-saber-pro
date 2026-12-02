/* Base de datos de cuadernillos oficiales del Icfes.
   Solo guarda enlaces. Las preguntas y las claves se consultan en cada PDF.
   Campos:
     id      identificador único
     m       módulo: 'lc', 'rc', 'cc', 'en'
     examen  'Saber Pro', 'Saber 11' o 'Saber TyT'
     titulo  nombre del cuadernillo
     url     enlace al PDF en icfes.gov.co
     n       número de preguntas sugerido para la hoja de respuestas, se puede cambiar
     letras  opciones posibles, por defecto 'ABCD'
     nota    opcional, aclaración corta
   Para agregar uno nuevo copia un bloque y cambia los datos. */
window.CUADERNILLOS = [
  { id:'s11-lc-2026', m:'lc', examen:'Saber 11', titulo:'Lectura Crítica 2026',
    url:'https://www.icfes.gov.co/wp-content/uploads/2026/03/16-feb-cuadernillo-de-preguntas-lectura-critica-saber-11-2026.pdf', n:49 },
  { id:'tyt-lc', m:'lc', examen:'Saber TyT', titulo:'Lectura Crítica',
    url:'https://www.icfes.gov.co/wp-content/uploads/2025/07/Cuadernillo_de_preguntas_lectura_critica_tyt.pdf', n:30 },

  { id:'s11-mat-2026', m:'rc', examen:'Saber 11', titulo:'Matemáticas 2026',
    url:'https://www.icfes.gov.co/wp-content/uploads/2026/04/09-Marzo_Cuadernillo-de-Preguntas-Matematicas-Saber-11-2026.pdf', n:40,
    nota:'Equivale a Razonamiento Cuantitativo' },
  { id:'tyt-rc', m:'rc', examen:'Saber TyT', titulo:'Razonamiento Cuantitativo',
    url:'https://www.icfes.gov.co/wp-content/uploads/2025/07/cuadernillo_de_Preguntas_Razonamiento_Cuantitativo_Saber_TyT.pdf', n:30 },

  { id:'tyt-cc-2026', m:'cc', examen:'Saber TyT', titulo:'Competencias Ciudadanas 2026',
    url:'https://www.icfes.gov.co/wp-content/uploads/2026/03/24-feb-cuadernillo-competencias-ciudadanas-saber-tyt-2026.pdf', n:30 },
  { id:'tyt-cc', m:'cc', examen:'Saber TyT', titulo:'Competencias Ciudadanas',
    url:'https://www.icfes.gov.co/wp-content/uploads/2025/07/cuadernillo_de_Preguntas_Competencias_Ciudadanas_Saber_TyT.pdf', n:30 },

  { id:'s11-en-2024', m:'en', examen:'Saber 11', titulo:'Inglés 2024',
    url:'https://www.icfes.gov.co/wp-content/uploads/2025/12/16-octubre-cuadernillo-ingles-saber-11-2024.pdf', n:50, letras:'ABCDEFGH',
    nota:'Trae dos exámenes de 25 preguntas' }
];

/* Páginas oficiales con todos los cuadernillos y guías */
window.CAJAS = [
  { titulo:'Caja de herramientas Saber Pro', url:'https://www.icfes.gov.co/caja-de-herramientas-saber-pro/' },
  { titulo:'Caja de herramientas Saber 11', url:'https://www.icfes.gov.co/caja-de-herramientas-saber-11/' },
  { titulo:'Caja de herramientas Saber TyT', url:'https://www.icfes.gov.co/evaluaciones-icfes/examen-saber-tyt/caja-de-herramientas-saber-tyt/' },
  { titulo:'Guía de módulos genéricos Saber Pro 2026-2', url:'https://www.icfes.gov.co/wp-content/uploads/2026/05/guia-de-orientacion-modulos-genericos-saber-pro-2026-2.pdf' },
  { titulo:'Guía de orientación Saber 11 2026-2', url:'https://www.icfes.gov.co/wp-content/uploads/2026/03/17-marzo-guia-de-orientacion-saber-11-2026-2.pdf' }
];

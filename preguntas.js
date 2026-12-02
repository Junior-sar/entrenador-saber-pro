/* Tus preguntas propias. Agrega objetos a la lista y súbelos al repo.
   Campos:
     id    texto único, por ejemplo 'loc-001'
     m     módulo: 'lc' Lectura Crítica, 'rc' Razonamiento Cuantitativo,
           'cc' Competencias Ciudadanas, 'en' Inglés
     c     competencia: c1, c2, c3, c4 (en Inglés p1 a p7)
     q     enunciado
     o     opciones en orden A, B, C, D
     a     índice de la correcta (A=0, B=1, C=2, D=3)
     e     explicación
     img   opcional, ruta a una imagen dentro de la carpeta img/
     imgAlt opcional, descripción corta de la imagen
     src   'icfes' si quieres que cuente como oficial en el filtro, si no omítelo
     ref   opcional, de dónde sale la pregunta

   Ejemplo (bórralo o reemplázalo):
   {
     id:'loc-001', m:'rc', c:'c1',
     q:'Según la gráfica, ¿en qué mes hubo más ventas?',
     o:['Enero', 'Febrero', 'Marzo', 'Abril'], a:2,
     e:'La barra de marzo es la más alta.',
     img:'img/loc-001.png', imgAlt:'Gráfica de barras de ventas por mes'
   },
*/
window.BANCO_LOCAL = [

];

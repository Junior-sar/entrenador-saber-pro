/* Preguntas originales adicionales: Razonamiento Cuantitativo con tablas y gráficas, e Inglés por partes.
   Igual que en el banco principal, la opción correcta va primero (a:0) y el orden se baraja en cada sesión. */
Object.assign(window.CTX, {
  n2_rc_datos: { title: 'Tabla · Datos móviles de una familia', html: `
<p>Una familia tiene un plan de datos de <b>16 GB al mes</b>. Cada GB adicional cuesta <b>$4.000</b>. Esta tabla muestra su consumo en cinco meses.</p>
<table class="tbl" style="margin-top:8px">
<thead><tr><th>Mes</th><th class="num">Consumo (GB)</th></tr></thead>
<tbody><tr><td>Enero</td><td class="num">12</td></tr><tr><td>Febrero</td><td class="num">15</td></tr><tr><td>Marzo</td><td class="num">18</td></tr><tr><td>Abril</td><td class="num">14</td></tr><tr><td>Mayo</td><td class="num">21</td></tr></tbody>
</table>` },
  n2_rc_transporte: { title: 'Gráfica · Cómo llegan a la universidad', html: `
<p>Se encuestó a <b>200 estudiantes</b> sobre el medio de transporte que usan para llegar a la universidad.</p>
<svg viewBox="0 0 360 200" role="img" aria-label="Gráfica de barras: bus 45 %, caminando 25 %, bicicleta 20 %, moto 10 %" style="width:100%;max-width:420px;margin-top:8px">
  <g font-family="Atkinson Hyperlegible, sans-serif" font-size="12" fill="currentColor">
    <line x1="40" y1="160" x2="350" y2="160" stroke="currentColor" opacity=".4"/>
    <rect x="55" y="25" width="55" height="135" fill="#1F3A68"/><text x="82" y="20" text-anchor="middle">45 %</text><text x="82" y="178" text-anchor="middle">Bus</text>
    <rect x="130" y="85" width="55" height="75" fill="#E2A21B"/><text x="157" y="80" text-anchor="middle">25 %</text><text x="157" y="178" text-anchor="middle">Caminando</text>
    <rect x="205" y="100" width="55" height="60" fill="#1E7A4C"/><text x="232" y="95" text-anchor="middle">20 %</text><text x="232" y="178" text-anchor="middle">Bicicleta</text>
    <rect x="280" y="130" width="55" height="30" fill="#B42A20"/><text x="307" y="125" text-anchor="middle">10 %</text><text x="307" y="178" text-anchor="middle">Moto</text>
  </g>
</svg>` },
  n2_en_c1: { title: 'Text completion · A new job', text: `When Laura finished university, she (1) ______ a job at a small software company. At first she was nervous because she had never (2) ______ in an office before. Her boss was very patient and (3) ______ her how to use the company's tools. Now, two years later, Laura is responsible (4) ______ a team of five people.` },
  n2_en_r1: { title: 'Reading · The community garden', text: `Three years ago, the people of a small neighbourhood in Barranquilla decided to turn an empty lot into a community garden. At the beginning, only six families took part. They cleaned the land, built wooden boxes and planted tomatoes, herbs and peppers.

Today more than forty families use the garden. Every Saturday morning they meet to water the plants and share the harvest. Children from the local school also visit once a week to learn about plants and healthy food.

Marta, one of the first volunteers, says the garden has changed the neighbourhood. "Before, we hardly knew our neighbours," she explains. "Now we talk every weekend, and when someone has a problem, people help." The group is now planning to collect rainwater so they can use less water from the city system.` }
});

window.BANCO.push(
/* ───────── RAZONAMIENTO CUANTITATIVO ───────── */
{id:'n2-rc01',m:'rc',c:'c1',x:'n2_rc_datos',q:'¿En cuántos de los cinco meses la familia consumió más datos de los que incluye su plan?',
 o:['2','3','1','4'],a:0,
 e:'Solo marzo con 18 GB y mayo con 21 GB superan los 16 GB del plan. Febrero con 15 GB queda por debajo.'},
{id:'n2-rc02',m:'rc',c:'c2',x:'n2_rc_datos',q:'¿Cuánto pagó la familia en total por GB adicionales durante los cinco meses?',
 o:['$28.000','$20.000','$8.000','$32.000'],a:0,
 e:'En marzo se pasaron 2 GB y en mayo 5 GB, en total 7 GB. 7 × $4.000 = $28.000. Quien solo cuenta mayo obtiene $20.000.'},
{id:'n2-rc03',m:'rc',c:'c2',x:'n2_rc_datos',q:'¿Cuál fue el consumo promedio mensual de la familia en esos cinco meses?',
 o:['16 GB','15 GB','18 GB','17 GB'],a:0,
 e:'12 + 15 + 18 + 14 + 21 = 80 GB. 80 ÷ 5 = 16 GB. El promedio coincide justo con lo que incluye el plan.'},
{id:'n2-rc04',m:'rc',c:'c3',x:'n2_rc_datos',q:'Uno de los integrantes afirma que "el consumo de datos de la familia aumenta todos los meses". ¿Es válida esta afirmación?',
 o:['No, porque en abril el consumo fue menor que en marzo.',
    'Sí, porque mayo es el mes con mayor consumo.',
    'Sí, porque el consumo de mayo casi duplica el de enero.',
    'No, porque el promedio de consumo es menor que el plan.'],a:0,
 e:'Para refutar que algo "aumenta todos los meses" basta un mes en que baje. De marzo a abril pasó de 18 a 14 GB. Que mayo sea el máximo no prueba un aumento continuo.'},
{id:'n2-rc05',m:'rc',c:'c1',x:'n2_rc_transporte',q:'¿Cuántos de los estudiantes encuestados llegan caminando?',
 o:['50','25','45','40'],a:0,
 e:'El 25 % de 200 es 200 × 0,25 = 50 estudiantes. La opción 25 confunde el porcentaje con la cantidad.'},
{id:'n2-rc06',m:'rc',c:'c2',x:'n2_rc_transporte',q:'Si el 30 % de los estudiantes que usan bus se pasara a la bicicleta, ¿qué porcentaje del total usaría bicicleta?',
 o:['33,5 %','50 %','26 %','29 %'],a:0,
 e:'Usan bus 200 × 0,45 = 90 estudiantes. El 30 % de 90 es 27. En bicicleta habría 40 + 27 = 67, que es 67 ÷ 200 = 33,5 %. Sumar 20 % + 30 % = 50 % es el error típico.'},
{id:'n2-rc07',m:'rc',c:'c3',x:'n2_rc_transporte',q:'Un estudiante concluye que "la mitad de los encuestados llega en un vehículo con motor". ¿Qué se puede decir de esta conclusión?',
 o:['Es incorrecta, porque bus y moto suman el 55 %, que es más de la mitad.',
    'Es correcta, porque bus y moto suman exactamente el 50 %.',
    'Es incorrecta, porque solo el bus tiene motor y corresponde al 45 %.',
    'Es correcta, porque caminando y bicicleta suman el 45 %.'],a:0,
 e:'Los medios con motor son bus y moto. 45 % + 10 % = 55 %, que supera la mitad, así que la afirmación no es exacta.'},
{id:'n2-rc08',m:'rc',c:'c2',q:'Un tanque de 1.200 litros está vacío. Se abre una llave que lo llena a 40 litros por minuto, pero el tanque tiene una fuga por la que salen 10 litros por minuto. ¿Cuánto tarda en llenarse?',
 o:['40 minutos','30 minutos','24 minutos','120 minutos'],a:0,
 e:'El tanque gana 40 − 10 = 30 litros por minuto. 1.200 ÷ 30 = 40 minutos. Si se ignora la fuga se obtiene 30 minutos.'},
{id:'n2-rc09',m:'rc',c:'c1',q:'En un mapa con escala 1:50.000, la distancia entre dos pueblos mide 6 cm. ¿Cuál es la distancia real?',
 o:['3 km','30 km','300 m','0,3 km'],a:0,
 e:'6 cm × 50.000 = 300.000 cm. Como 1 km = 100.000 cm, la distancia es 3 km.'},
{id:'n2-rc10',m:'rc',c:'c3',q:'Un almacén anuncia: "50 % de descuento y, encima, otro 50 % en caja. ¡Te lo llevas gratis!". ¿Por qué el anuncio es engañoso?',
 o:['Porque el segundo descuento se aplica sobre el precio ya rebajado, así que se paga el 25 % del precio original.',
    'Porque dos descuentos del 50 % equivalen a un descuento del 50 %.',
    'Porque los descuentos solo se pueden sumar si son del mismo producto.',
    'Porque el segundo descuento se aplica sobre el precio original y se paga el 50 %.'],a:0,
 e:'Si el precio es P, después del primer descuento queda 0,5P y después del segundo 0,5 × 0,5P = 0,25P. Los descuentos sucesivos se multiplican, no se suman.'},
{id:'n2-rc11',m:'rc',c:'c2',q:'En una bolsa hay 3 balotas rojas, 5 azules y 2 verdes. Si se saca una al azar, ¿cuál es la probabilidad de que NO sea azul?',
 o:['1/2','3/10','1/5','7/10'],a:0,
 e:'Hay 10 balotas y 5 no son azules, las 3 rojas y las 2 verdes. 5/10 = 1/2.'},
{id:'n2-rc12',m:'rc',c:'c2',q:'Una persona invierte $2.000.000 en un CDT que paga 10 % de interés simple anual. ¿Cuánto gana de interés en 18 meses?',
 o:['$300.000','$200.000','$2.300.000','$180.000'],a:0,
 e:'El interés anual es $200.000. 18 meses son 1,5 años, así que gana 200.000 × 1,5 = $300.000. $2.300.000 es el total que recibe, no la ganancia.'},

/* ───────── INGLÉS ───────── */
{id:'n2-en01',m:'en',c:'p1',q:'Where can you see this notice?  "Check-in closes 45 minutes before departure."',
 o:['At an airport','At a cinema','At a hospital','At a school'],a:0,
 e:'"Check-in" y "departure" (salida) son palabras típicas de un aeropuerto.'},
{id:'n2-en02',m:'en',c:'p1',q:'Where can you see this notice?  "Fresh bread every morning from 6 a.m."',
 o:['At a bakery','At a bank','At a garage','At a post office'],a:0,
 e:'"Fresh bread" (pan fresco) indica una panadería.'},
{id:'n2-en03',m:'en',c:'p2',q:'Which word matches the definition?  "A person who looks after people\'s teeth."',
 o:['dentist','nurse','pharmacist','surgeon'],a:0,
 e:'"Teeth" son dientes. Quien cuida los dientes es el dentist.'},
{id:'n2-en04',m:'en',c:'p2',q:'Which word matches the definition?  "You use this to pay for things without cash."',
 o:['credit card','wallet','receipt','coin'],a:0,
 e:'"Without cash" significa sin efectivo. La tarjeta de crédito sirve para eso. Una "coin" es efectivo y una "wallet" solo guarda el dinero.'},
{id:'n2-en05',m:'en',c:'p3',q:'Complete the conversation.  A: "How long have you lived in Cartagena?"  B: "______"',
 o:['Since 2019.','Two years ago.','In the old city.','Yes, I have.'],a:0,
 e:'"How long have you…" pregunta por duración. "Since 2019" responde desde cuándo. "Two years ago" sirve para el pasado simple, no para el presente perfecto.'},
{id:'n2-en06',m:'en',c:'p3',q:'Complete the conversation.  A: "I\'m sorry I\'m late."  B: "______"',
 o:['Don\'t worry, we haven\'t started yet.','Yes, I am.','You\'re welcome.','Nice to meet you.'],a:0,
 e:'Ante una disculpa, lo natural es tranquilizar a la otra persona. "You\'re welcome" responde a un agradecimiento, no a una disculpa.'},
{id:'n2-en07',m:'en',c:'p4',x:'n2_en_c1',q:'Choose the word for gap (1).',
 o:['got','get','getting','gets'],a:0,
 e:'La historia ocurre en pasado ("finished"), así que se necesita el pasado simple "got".'},
{id:'n2-en08',m:'en',c:'p4',x:'n2_en_c1',q:'Choose the word for gap (2).',
 o:['worked','work','working','works'],a:0,
 e:'Después de "had never" va el participio pasado: "had never worked".'},
{id:'n2-en09',m:'en',c:'p4',x:'n2_en_c1',q:'Choose the word for gap (3).',
 o:['showed','said','told','explained'],a:0,
 e:'"Show someone how to do something" es la estructura correcta. "Explain" y "say" no llevan a la persona directamente después del verbo.'},
{id:'n2-en10',m:'en',c:'p7',x:'n2_en_c1',q:'Choose the word for gap (4).',
 o:['for','of','to','with'],a:0,
 e:'La expresión es "responsible for", responsable de.'},
{id:'n2-en11',m:'en',c:'p5',x:'n2_en_r1',q:'How many families took part in the garden at the beginning?',
 o:['Six','Three','Forty','Five'],a:0,
 e:'El texto dice que al principio participaron solo seis familias. Cuarenta es el número actual.'},
{id:'n2-en12',m:'en',c:'p5',x:'n2_en_r1',q:'What do the families do every Saturday morning?',
 o:['They water the plants and share the harvest.','They clean the empty lot.','They visit the local school.','They build wooden boxes.'],a:0,
 e:'"Every Saturday morning they meet to water the plants and share the harvest." Limpiar el lote y construir cajas fue al comienzo.'},
{id:'n2-en13',m:'en',c:'p6',x:'n2_en_r1',q:'According to Marta, the most important change in the neighbourhood is that:',
 o:['neighbours now know and help each other.','people eat more vegetables.','children get better grades.','families save money on food.'],a:0,
 e:'Marta dice que antes casi no conocían a sus vecinos y que ahora hablan y se ayudan. Las otras opciones no aparecen en el texto.'},
{id:'n2-en14',m:'en',c:'p6',x:'n2_en_r1',q:'Why does the group want to collect rainwater?',
 o:['To use less water from the city.','To sell it to other neighbourhoods.','Because the city cut their water.','Because rainwater is better for tomatoes.'],a:0,
 e:'El último párrafo dice que quieren recoger agua lluvia para usar menos agua del sistema de la ciudad.'}
);

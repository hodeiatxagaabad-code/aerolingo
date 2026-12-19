// Subcapítulos de cada capítulo según el índice de los manuales EFAV (M02 B1 Ed05 y M06T B1 Ed04)
// y qué lecciones de Aprender caen en cada uno. Los usan Cuestionarios (elegir por subcapítulo) y Facts.
// M6 se numera como el manual (6.11 → 11.1, 11.2…); M2 con el número del módulo delante (2.2 → 2.2.1 Estática…).
// Cuando una lección cubre dos subcapítulos seguidos, van juntos (2.7–2.9, 10.3–10.4).
window.SUBCAPS = {
  "2.1": [
    { n: "2.1.1", t: "Naturaleza de la materia: elementos, átomos y moléculas", les: [1, 2, 3] },
    { n: "2.1.2", t: "Compuestos químicos", les: [4] },
    { n: "2.1.3", t: "Estados: sólido, líquido y gaseoso", les: [5] },
    { n: "2.1.4", t: "Transiciones entre estados", les: [6] }],
  "2.2": [
    { n: "2.2.1", t: "Estática", les: [1, 2, 3, 4, 5, 6] },
    { n: "2.2.2", t: "Cinética", les: [7, 8, 9, 10, 11] },
    { n: "2.2.3", t: "Dinámica", les: [12, 13, 14, 15, 16] },
    { n: "2.2.4", t: "Dinámica de fluidos", les: [17, 18, 19] }],
  "2.3": [
    { n: "2.3.1", t: "Temperatura, escalas y calor", les: [1, 2, 3, 4] },
    { n: "2.3.2", t: "Expansión volumétrica", les: [5] },
    { n: "2.3.3", t: "Primera y segunda leyes de la termodinámica", les: [6] },
    { n: "2.3.4", t: "Gases y leyes de los gases ideales", les: [7] },
    { n: "2.3.5", t: "Expansión isotérmica y adiabática, ciclos del motor y refrigeradores", les: [8] },
    { n: "2.3.6", t: "Calor latente, energía térmica y calor de combustión", les: [9] }],
  "2.4": [
    { n: "2.4.1", t: "Naturaleza de la luz", les: [1] },
    { n: "2.4.2", t: "Reflexión y refracción: espejos y lentes", les: [2, 3] },
    { n: "2.4.3", t: "Fibra óptica", les: [4] }],
  "2.5": [
    { n: "2.5.1", t: "Movimiento ondulatorio", les: [1, 2, 3] },
    { n: "2.5.2", t: "Sonido", les: [4, 5] }],
  "6.1": [
    { n: "1.1", t: "Aceros de aleación utilizados en aeronaves", les: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
    { n: "1.2", t: "Ensayos de materiales férreos", les: [14, 15, 16, 17] },
    { n: "1.3", t: "Procedimientos de reparación e inspección", les: [18, 19] }],
  "6.2": [
    { n: "2.1", t: "Generalidades", les: [1] },
    { n: "2.2", t: "Aluminio y aleaciones de aluminio", les: [2, 3, 4, 5, 6] },
    { n: "2.3", t: "El magnesio y sus aleaciones", les: [7] },
    { n: "2.4", t: "Titanio y sus aleaciones", les: [8] },
    { n: "2.5", t: "El níquel y sus aleaciones", les: [9] },
    { n: "2.6", t: "Cobre y sus aleaciones", les: [10] },
    { n: "2.7–2.9", t: "Plomo, cinc y cadmio", les: [11] },
    { n: "2.10", t: "Ensayos de los metales no férreos", les: [12] },
    { n: "2.11", t: "Procedimientos de reparación e inspección", les: [13, 14, 15, 16] }],
  "6.3": [
    { n: "3.1", t: "Materiales compuestos y no metálicos (distintos de la madera y los textiles)", les: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
    { n: "3.2", t: "Estructuras de madera", les: [11, 12, 13, 14] },
    { n: "3.3", t: "Revestimientos de material textil", les: [15, 16, 17] }],
  "6.4": [
    { n: "4.1", t: "Fundamentos químicos", les: [1, 2, 3] },
    { n: "4.2", t: "Tipos de corrosión y su identificación", les: [4, 5, 6, 7, 8] }],
  "6.5": [
    { n: "5.1", t: "Tornillos roscados", les: [1, 2, 3, 4] },
    { n: "5.2", t: "Pernos, espárragos y tornillos", les: [5, 6, 7, 8, 9] },
    { n: "5.3", t: "Dispositivos de bloqueo", les: [10, 11, 12] },
    { n: "5.4", t: "Remaches de aeronaves", les: [13, 14, 15] }],
  "6.6": [
    { n: "6.1", t: "Tipos de tuberías rígidas y flexibles", les: [1] },
    { n: "6.2", t: "Métodos de empalme de tuberías rígidas", les: [2, 3] },
    { n: "6.3", t: "Tuberías de fluidos flexibles", les: [4, 5] }],
  "6.7": [
    { n: "7.1", t: "El diseño de resortes", les: [1, 2, 3, 4, 5] }],
  "6.8": [
    { n: "8.1", t: "Función de los cojinetes", les: [1] },
    { n: "8.2", t: "Tipos de cojinetes y denominaciones", les: [2, 3, 4, 5] }],
  "6.9": [
    { n: "9.1", t: "Tipos de engranajes y sus aplicaciones", les: [1, 2] },
    { n: "9.2", t: "Sistema de engranajes", les: [3] },
    { n: "9.3", t: "Correas y poleas, cadenas y ruedas dentadas", les: [4, 5] }],
  "6.10": [
    { n: "10.1", t: "Tipos de cables", les: [1, 2] },
    { n: "10.2", t: "Herrajes, tensores y dispositivos", les: [3, 4] },
    { n: "10.3–10.4", t: "Cables Bowden y sistemas de mando flexible", les: [5] }],
  "6.11": [
    { n: "11.1", t: "Conductores en el avión", les: [1] },
    { n: "11.2", t: "Tipos de cables, estructura y características", les: [2, 3, 4] },
    { n: "11.3", t: "Cables de alta tensión y coaxiales", les: [5, 6] },
    { n: "11.4", t: "Engarzado a presión", les: [7] },
    { n: "11.5", t: "Conectores, patillas, aislantes, acoplamientos y códigos", les: [8, 9] }]
};

  ////////////////// Decidí que era mejor idea para mi volver a escribir el codigo desde 0 pues lo encontraba mas comodo el ver como poco a poco iba tomando forma y asi poder resolver los incisos correctamente 

var sueldo = 2000;

var edad_18 = 0.1;
var edad_25 = 0.2;
var edad_50 = 0.3;
var monto_hijos_precio = 0.2;
var propiedad_monto = 0.35  ////// nueva variable
var salario_monto = 0.05; ////// nueva variable

var conyugue_18 = 0.1;
var conyugue_25 = 0.2;
var conyugue_50 = 0.3;

var nombre; /// texto
var edad;
var edad_conyuge;
var salario; ////// nueva variable
var propiedades; ////// nueva variable  


///////////////// variables del recargo
var recargo = 0;
var recargo_hijos = 0;
var recargo_propiedades = 0; ////// nueva variable
var recargo_salario= 0;//////// nueva variable
///////////////// variables del recargo

var recargo_total = 0;
var monto_completo = 0;
////////////////////////////////////////////////////////////////////////// Parte de preguntas
do {
  var recargo_total = 0;
  var monto_hijos = 0; /////// esta variable me causo problemas pues me tiraba error cuando solo ponia esposa y esposo pero no tenia hijos  pues no tenia antes el valor de cero, esto me hizo ver como algunas variables necesita estar definidas desde antes para que no me den errores a futuro 
nombre = prompt("Ingrese su primer nombre y su primer apellido");

edad = parseInt(prompt( "Ingrese su edad ( Numero solamente)"));

if (edad < 18){
  alert ("Lo sentimos usted no puede pedir una aseguranza");
}
else {

var casado; // texto

casado = prompt(" Está casado actualmente ?");
if("SI" == casado.toUpperCase()){
  edad_conyuge = parseInt(prompt("¿Que edad tiene su esposo/a?"));
}

if (edad_conyuge < 18){
  alert ("Lo sentimos su esposa/o no puede pedir una aseguranza, continuaremos solamente con usted");
}

/**
 * 1. convierta la cantidad de hijos a numero
 */
var hijos // texto  para poder activar el if y asi activar el uppercase
 hijos = prompt("Actualmente tiene hijos/as?");

if("SI" == hijos.toUpperCase()){
  monto_hijos = parseInt(prompt("Ingrese la cantidad de hijos que posee"));
}

//////////////////////////////////////////////////////////////////////////// parte logica
if ( edad >=18 && edad <=24) {

recargo = sueldo * edad_18;
recargo_total = recargo_total + recargo;  
}

else if ( edad >=25 && edad <=49) {

recargo = sueldo * edad_25;
recargo_total = recargo_total + recargo;  
}

else if ( edad >=50 ){
recargo = sueldo * edad_50;
recargo_total = recargo_total + recargo;  

}  


/** 
 * 2. Recargo por la edad del conyuge
 */

if (edad_conyuge >=18 && edad_conyuge <=24) {
 recargo = sueldo * conyugue_18;
 recargo_total = recargo_total + recargo;

}

else if  (edad_conyuge >=25 && edad_conyuge <=49) {
 recargo = sueldo * conyugue_25;
 recargo_total = recargo_total + recargo;

}

else if ( edad_conyuge >=50 ){
recargo = sueldo * conyugue_50;
 recargo_total = recargo_total + recargo;

}
propiedades = parseInt(prompt("Ingrese las propiedades que tiene"));
if (propiedades >= 1) {
  recargo_propiedades = sueldo * propiedades * propiedad_monto;
}
else {
  recargo_propiedades = 0;
}


salario = parseInt(prompt("Ingrese en valores enteros su salario"));
if (sueldo > 1) {

  recargo_salario = salario * salario_monto;
}

if (monto_hijos >=1){
recargo_hijos = sueldo * monto_hijos * monto_hijos_precio;

}

else {
  recargo_hijos = 0;
}

/**
 * 3. Recargo por la cantidad de hijos 
 */ 

recargo_total = recargo_total + recargo_propiedades + recargo_salario + recargo_hijos;


monto_completo = recargo_total + sueldo;
alert ( " para la persona "+nombre);
alert ( "su recargo de salario es de un "+ recargo_salario)
alert("su recargo de vivienda es de un " + recargo_propiedades)
alert (" su recargo por sus hijos es de "+ recargo_hijos)
alert ( "su recargo total  es de "+recargo_total);
alert ( " por ende su sueldo de  "+ sueldo+ " le hace un total de " +monto_completo);
var  otra = prompt("Si gusta hacer otra cotizacion escriba SI, de lo contrario SALIR");
if ( "SI" == otra.toUpperCase()){
  otra.toUpperCase();
}
}
} while (otra.toUpperCase() == "SI");

 if (otra.toUpperCase() == "SALIR") {
  alert("Gracias por su visita. Esperamos verlo de nuevo.");
  alert("Diego Cifuentes, 26001221");
} else {
  alert("Opcion incorrecta");
}








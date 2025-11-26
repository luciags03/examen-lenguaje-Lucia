/**
 * 
 */
let saldo = 4000;
//En esta funcion vamos a hacer que el usuario ingrese dinero 
function IngresarDinero() {
	let dineroAIngresar = Number(document.getElementById("dineroAIngresar").value);
	saldo += dineroAIngresar;
	document.getElementById("saldo").innerText = "Su saldo actual es de " + saldo;
}
//En esta funcion vamos a hacer que el usuario retire dinero 
function RetirarDinero() {
	let dineroARetirar = Number(document.getElementById("dineroARetirar").value);
	saldo -= dineroARetirar;
	document.getElementById("saldo").innerText = "Su saldo actual es de " + saldo;
}

function EnviarInversion() {
	let dineroInvertir = Number(document.getElementById("invertir").value);

	if (dineroInvertir > saldo) {
		alert("Invierte una cantidad igual o inferior a tu saldo");
	}
	else if (dineroInvertir < 1000) {
		let interes1 = dineroInvertir * 0.01;
		let totalConInteres = dineroInvertir + interes1;
		document.getElementById("inversion").innerText =
			"Tu inversión con 1% de interés es " + totalConInteres;

	} else if (dineroInvertir <= 5000) {
		let interes2 = dineroInvertir * 0.025;
		let totalConInteres2 = dineroInvertir + interes2;
		document.getElementById("inversion").innerText =
			"Tu inversión con 2,5% de interés primer mes: " + totalConInteres2;

	} else {
		alert("Ingrese algo");
	}


}










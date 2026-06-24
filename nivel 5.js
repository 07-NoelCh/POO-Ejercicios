// crea la clase CuentaBancaria con la propiedad saldo y los métodos depositar, retirar y verSaldo
class CuentaBancaria {

    constructor(saldo) {
        this.saldo = saldo;
    }

    depositar(monto) {
        this.saldo += monto;
    }

    retirar(monto) {
        this.saldo -= monto;
    }

    verSaldo() {
        return this.saldo;
    }
}
// crea una instancia de la clase CuentaBancaria
let cuenta = new CuentaBancaria(1000);

cuenta.depositar(500);
cuenta.retirar(200);

console.log(cuenta.verSaldo());




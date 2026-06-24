// crea la clase Animal con la propiedad nombre y el método hacerSonido
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hacerSonido() {
        return this.nombre + " hace un sonido";
    }
}
// crea la clase Perro que hereda de la clase Animal y sobrescribe el método hacerSonido
class Perro extends Animal {

    hacerSonido() {
        return "Guau";
    }

}
// crea una instancia de la clase Perro
let perro = new Perro("Firulais");

console.log(perro.hacerSonido());

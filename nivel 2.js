// crea la función constructora Persona con las propiedades nombre y edad, y el método saludar
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;

    this.saludar = function() {
        return "Hola, soy " + this.nombre;
    };
}
// crea dos instancias de la función constructora Persona
let persona1 = new Persona("Juan", 20);
let persona2 = new Persona("Ana", 25);

console.log(persona1.saludar());
console.log(persona2.saludar());
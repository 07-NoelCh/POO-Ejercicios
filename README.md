# POO-Ejercicios
## 🧠 Resumen: POO en JavaScript

### 📌 ¿Qué es la POO?

La Programación Orientada a Objetos (POO) es un paradigma donde organizás el código en objetos que tienen:

* **Propiedades** (datos)
* **Métodos** (acciones)

### Ejemplo simple

```javascript
let persona = {
    nombre: "Juan",

    saludar: function() {
        return "Hola";
    }
};
```

---

## ⚠️ Importante en JavaScript

JavaScript **NO** es basado en clases, sino en **prototipos**.

👉 Esto significa:

* Los objetos heredan de otros objetos.
* Existe una cadena de prototipos (**prototype chain**).

---

## 🧬 Prototipos

Todos los objetos tienen acceso a un prototipo.

### Ejemplo

```javascript
let obj = {};

obj.toString(); // viene del prototipo Object
```

👉 Aunque no lo veas, existe internamente:

```text
obj → Object.prototype → null
```

---

## 🏗️ Funciones Constructoras + `new`

Sirven para crear múltiples objetos.

### Ejemplo

```javascript
function Perro(nombre) {
    this.nombre = nombre;
}

Perro.prototype.ladrar = function() {
    return "Guau";
};

let perro1 = new Perro("Firulais");
```

### 👉 `new`

* Crea un objeto.
* Asigna `this`.
* Conecta el prototipo automáticamente.

---

## 🧱 Clases (ES6)

Son "azúcar sintáctico" (una forma más linda de escribir lo mismo).

### Ejemplo

```javascript
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }

    hablar() {
        return `${this.nombre} hace ruido`;
    }

    hablar(velocidad) {
        return `${this.nombre} hace ruido`;
    }
}
```

👉 Internamente usa prototipos igual.

---

## 👨👩👧 Herencia (`extends`)

Permite reutilizar código.

### Ejemplo

```javascript
class Gato extends Animal {
    maullar() {
        return "Miau";
    }
}
```

### 👉 Usa

* `extends` → heredar
* `super()` → llamar al constructor padre

---

## 🧩 Pilares de la POO

Los más importantes:

* **Encapsulación** → agrupar datos y métodos.
* **Abstracción** → simplificar la realidad.
* **Herencia** → reutilizar código.
* **Polimorfismo** → mismo método, distinto comportamiento.

---

# 📝 Ejercicios (de menor a mayor dificultad)

## 🟢 Nivel 1

1. Crear un objeto `auto` con:

   * marca
   * modelo
   * método `arrancar()`

2. Acceder a una propiedad del objeto.

---

## 🟡 Nivel 2

3. Crear una función constructora `Persona`:

   * nombre
   * edad
   * método `saludar()`

4. Crear 2 personas con `new`.

---

## 🟠 Nivel 3

5. Usar prototipos:

```javascript
Persona.prototype.caminar = function() {
    return "Estoy caminando";
};
```

---

## 🔵 Nivel 4

6. Crear una clase `Animal`:

   * propiedad `nombre`
   * método `hacerSonido()`

7. Crear una clase `Perro` que herede de `Animal`.

---

## 🔴 Nivel 5 (Desafío)

8. Crear una clase `CuentaBancaria`:

* saldo

Métodos:

* `depositar()`
* `retirar()`
* `verSaldo()`

---

# ❓ Preguntas para estudiar

## 🧠 Conceptuales

1. ¿Qué es un objeto en JavaScript?
2. ¿Qué diferencia hay entre clase y objeto?
3. ¿Qué es un prototipo?
4. ¿Qué hace la palabra `new`?
5. ¿Por qué JS no es realmente orientado a clases?

---

## ⚙️ Técnicas

6. ¿Qué diferencia hay entre:

   * método dentro del constructor
   * método en `prototype`?

7. ¿Qué hace `extends`?

8. ¿Para qué sirve `super()`?

9. ¿Qué es la `prototype chain`?

---

## 🔥 Pensamiento (Importantes)

10. ¿Cuándo conviene usar POO y cuándo no?

11. ¿Qué ventaja tiene sobre código "normal"?

12. ¿Qué problema resuelve la herencia?

---

# 🎯 Tip clave para la escuela

Si entendés esto, ya estás adelantado:

> 👉 "En JavaScript TODO gira alrededor de objetos y prototipos"

---

# ✅ Respuestas

## 🧠 Conceptuales

### 1. ¿Qué es un objeto en JavaScript?

Un objeto es una estructura que almacena información y acciones relacionadas mediante propiedades y métodos.

### 2. ¿Qué diferencia hay entre clase y objeto?

Una clase es una plantilla para crear objetos. Un objeto es una instancia creada a partir de una clase.

### 3. ¿Qué es un prototipo?

Es un objeto del que otros objetos heredan propiedades y métodos en JavaScript.

### 4. ¿Qué hace la palabra `new`?

`new` crea un objeto nuevo, asigna el valor de `this` y conecta automáticamente el prototipo.

### 5. ¿Por qué JavaScript no es realmente orientado a clases?

Porque internamente utiliza prototipos para la herencia. Las clases son solo una forma más simple de escribir código basado en prototipos.

---

## ⚙️ Técnicas

### 6. ¿Qué diferencia hay entre un método dentro del constructor y uno en `prototype`?

* Dentro del constructor: cada objeto tiene su propia copia del método.
* En `prototype`: todos los objetos comparten el mismo método y se ahorra memoria.

### 7. ¿Qué hace `extends`?

Permite que una clase herede propiedades y métodos de otra clase.

### 8. ¿Para qué sirve `super()`?

Sirve para llamar al constructor de la clase padre y poder usar sus propiedades.

### 9. ¿Qué es la `prototype chain`?

Es la cadena de prototipos que JavaScript recorre para buscar una propiedad o método cuando no lo encuentra en el objeto actual.

#### Ejemplo

```text
objeto → prototipo → Object.prototype → null
```

---

## 🔥 Pensamiento

### 10. ¿Cuándo conviene usar POO y cuándo no?

Conviene usar POO cuando el proyecto es grande y tiene muchos elementos relacionados. No siempre es necesaria en programas pequeños o simples.

### 11. ¿Qué ventaja tiene sobre código "normal"?

Permite organizar mejor el código, reutilizarlo y facilitar su mantenimiento.

### 12. ¿Qué problema resuelve la herencia?

Evita repetir código porque una clase pu

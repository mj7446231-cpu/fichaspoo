//herencia


class Animal {

    constructor(nombre,especie,edad=0){
        this.nombre=nombre;
       
    }
hacerSonido(sonido){
    document.write(`<p> ${this.nombre} es un ${this.especie} que hace ${sonido}`);
}

}
class Perro extends Animal {
 constructor(nombre,raza){
    supefr(nombre) ;
    this.raza=raza;

 }
 hacerSonido(){
    return `${this.nombre} ladra`;
 }
}
const miPerro =new Perro ("Firulais","Ladrador");
const miAnimal =new Animal("Animal Generico")
document.write("<p>" + miPerro.hacerSonido() + "</p>"); 
document.write("<p>" + miAnimal.hacerSonido() + "</p>");

 
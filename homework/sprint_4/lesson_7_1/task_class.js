class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }

  describe() {
    console.log(`Это ${this.name} ${this.species}`);
  }

  makeSound() {
    console.log('Животное издает звук');
  }
}

class Dog extends Animal {
  constructor(name, species = 'Собака') {
    super(name, species);
  }
  makeSound() {
    console.log('Собака лает: Гав');
  }

  fetch() {
    console.log(`${this.name} принес предмет!`);
  }
}

const barsik = new Animal('Барсик', 'Кот');
barsik.describe();
barsik.makeSound();

const reks = new Dog('Рекс');
reks.describe();
reks.makeSound();
reks.fetch();

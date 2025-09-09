function Person(name, age,num) {
    this.name = name;
    this.age = age;
    this.num=num;

    this.show = function() {
        console.log("name: " + this.name);
        console.log("age: " + this.age);
        console.log("num: " + this.num);


    }
}

const perso = new Person("anu", 12,678900);
const perso1 = new Person("diya",45,80900);
perso.show();
perso1.show();
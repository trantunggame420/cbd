//function tambah(a, b) {
    //return a + b;
//}//

//let hasil = tambah(5, 4);/
//console.log("hasil: " + hasil);//

//let car = {
    //name: "flat",
    //modle: 500,
  //  weight: "850kg",
//    color: "white",

    //start: function() {
  //      console.log("mobil dinyalakan.");
//    },
   // drive: function() {
    //    console.log("mobil berjalan.");
  //  },
//    break: function() {
    //    console.log("mobil mengerem.");
  //  },
//    stop: function() {
    //    console.log("mobil berhenti.");
  //  }
//};
//console.log(car.name);
//console.log(car.color)

//car.start();
//car.drive();//

/*let bike = {
    name: "sWimcycle.",
    gear: 21,
    color: "black.",

    start: function() {
        console.log("sepeda mulai dikayuh.");
    },
    break: function() {
        console.log("sepeda mengerem.");
    }
};
console.log(bike.name);
console.log(bike.gear);
console.log(bike.color);

bike.start();
bike.break();*/

/*function Car(name, model, color, weight) {
  this.name = name;
  this.model = model;
  this.color = color;
  this.weight = weight;

  this.start = function() {
    console.log(`${this.name} dinyalakan.`);
  };
  this.drive = function() {
    console.log(`${this.name} sedang berjalan.`)
  };
}

let cat1 = new Car("Toyota", 2020, "blue", "1000gk");
let car2 = new Car("Honda", 2021, "red", "950kg");

car1.start();
car2.drive();*/

/*class Car {
  constructor(name, model, color) {
    this.name = name;
    this.model = model;
    this.color = color;
    this.weight = weight;
  }

  start() {
    console.log(`${this.name}dinyalakan.`);
  }
  
  drive() {
    console.log(`${this.name} berjalan.`)
  }
}

let car1 = new Car("Toyota", 2021, "blue")
car1.start();*/

/*class bike {
  constructor(name, gear, color) {
    this.name = name;
    this.gear = gear;
    this.color = color;
  }
  start() {
    console.log(`${this.name}digoes.`)
  };
  drive() {
    console.log(`${thos.name}berjalan.`)
  }
  let bike = new bike("polygon", 21, "blue")
  bike.start();
}*/

class mahasiswa {
  constructor(name, depart, ang) {
    this.name = name;
    this.depart = depart;
    this.ang = ang;
  }
  perke() {
    console.log(`halo, saya ${this.name} mahasiswa ${this.depart} angkatan ${this.ang}`)
  };
  senior() {
    console.log(`halo, saya ${this.name} mahasiswa ${this.depart} angkaran ${this.ang}`)
  };
}
let mahasiswa = siswa("ageng","rpl", "2025 ")


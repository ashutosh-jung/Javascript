// // const student ={
// //   name:"Ashutosh Jung Thapa",
// //   marks: 90,
// //   printMarks:function(){
// //     console.log("marks = ",this.marks);

// //   }
// // }

// const employee ={
//   calTax1(){
//     console.log("tax rate is 10%");
//   },
// };

// const ashutoshThapa ={
//   salary: 100000,
//   calcTax() {
//     console.log("tax rate is 20%");
//   },

// };

// ashutoshThapa.__proto__ = employee;

//classes in javascript
class ToyotaCar {
  constructor(brand, mileage) {
    console.log("creating new object");
    this.brandName = brand;
    this.mileage = mileage;
  }
  start() {
    console.log("start");

  }
  stop() {
    console.log("stop");
  }
  setBrand (brand) {
    this.brandName = brand;
  }

}

let fortuner = new ToyotaCar("Fortuner", 20);
console.log(fortuner);
let innova = new ToyotaCar("Innova", 15);
console.log(innova);

// const student ={
//   name:"Ashutosh Jung Thapa",
//   marks: 90,
//   printMarks:function(){
//     console.log("marks = ",this.marks);

//   }
// }

const employee ={
  calTax1(){
    console.log("tax rate is 10%");
  },
};

const ashutoshThapa ={
  salary: 100000,
  calcTax() {
    console.log("tax rate is 20%");
  },

};

ashutoshThapa.__proto__ = employee;
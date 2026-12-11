// // Week 2 - Array, Object, Function
// //=================Array=================
// // const myArray = [1, 2, 3, 4, 5]
// // console.log(myArray);

// // //  เข้าถึงArray  acccing
// // console.log(myArray[1])  // 2
// // console.log(myArray[5])  // undifined

// // //แก้ไข Array acccing
// // myArray[0] = 20
// // console.log("new Array : ", myArray); //20, 2, 3, 4, 5

// const fruits = ["apples",  "banana", "mango", "strawberries", "pineapple", "grapefruit"]
// console.log(fruits);

// const numbers = [ 10, 20, 30, 40 ]

// // // push()  เพิ่มที่ท้าย    เพิ่ม 100
// numbers.push(100)
// console.log(numbers);

// // //  pop() ลบที่ท้าย  ลบ 100
// numbers.pop()
// console.log(numbers);

// // //  shift() ลบที่หัว  ลบตัวแรก
// numbers.shift()
// console.log(numbers);
// // //  unshift()  เพิ่มที่หัว  เพิ่ม 500 ใน ตัวแรก
// numbers.unshift(500)
// console.log(numbers);

// // //  concat()  รวมเป็น array ใหม่

// const firstNumbers = [10, 20, 30];
// const secondNumbers = [300, 500, 700];
// const totalNumbers = firstNumbers.concat(secondNumbers);
// console.log(totalNumbers);

// let language = ["python", "javaScript", "Golang"];

// // // // includes  ตรวจสอบว่ามีหรือไม่   ไม่แก้ Array เดิม
// console.log(language.includes("python"));
// console.log(language.includes("java"));

// // // // join() นำสมาชิกใน Array มาต่อกันเป็น String  โดยสามารถกำหนดตัวคั่นได้
// console.log(language.join("-"));

// // // // reverse()  สลับตำแหน่งสมาชิกใน Array  โดยแก้ไข Array เดิม
// console.log(language.reverse());

// // // // slice()  ตัดสมาชิกใน Array  โดยไม่แก้ไข Array เดิม
// console.log(language.slice(0, 2));
// console.log(language.slice(0, 1));

// let numbers = [10, 2, 7, 4, 5];
// // // // sort()  จัดเรียงสมาชิกใน Array  โดยแก้ไข Array เดิม
// sortArray = numbers.sort();
// // console.log(numbers.sort());
// console.log(sortArray);

// sortNumbersAsc = numbers.sort( (a, b) => a - b);
// console.log(sortNumbersAsc);
// saortNumbersDesc = numbers.sort( (a, b) => b - a);
// console.log(saortNumbersDesc);

// // // Objects
// const person = {
//   firstName: "Phitchaporn",
//   age: 21,
//   location: ["Suphanburi", "samchuk"],
//   isProgrammer: false,
// };
// console.log(person);

// // // // Accesing properties
// console.log(typeof person);
// console.log(person.firstName);
// console.log(person.location[0]);
// console.log(person["isProgrammer"]);

// // // // updating properties`
// // // console.log(person.firstName);
// console.log((person.firstName = "paer"));

// console.log(person);

// // // // Add new properties
// person.lastName = "Sudta";
// console.log(person);

// person.zipcode = "72130";
// console.log(person);


// // Function Declaration
// function greet() {
//     console.log("Hello there");
// }

// greet();

// function sayHello(userName) { //paramater
//     console.log(`Hello ${userName}`);  // ใช้เครื่องหมาย backtick `  เพื่อใช้ ${} แทนการต่อ String
// }

// sayHello("Phitchaporn"); //argument

// // // return statemen
// function add(numberOne, numberTwo) {
//     return numberOne + numberTwo;
// }

// const result = add(10, 20);
// console.log(result);

// // // Function Expression  เก็บฟังก์ชันไว้ในตัวแปร
// const greetings = function(user) {
//     alert(`Hell ${user}`);
//     console.log(`Hello ${user}`); }

// // // เรียกใช้งานฟังก์ชัน
// greetings("paer");

// // callback function

function greetings(name, cb) {
    console.log(`Hello ${name}`)
    cb()
}

function callMe() {
    console.log("I am callback function")
}

greetings("phitchaporn", callMe)

// // JSON:  JavaScript Object Notation
// // Example

const person = {
  name: "Phitchaporn",
  age: 21,
  email: "phitchaporn@example.com",
  isSubscribed: true,
  "hobbies ": ["Reading", "Watching", "Playing"],
  address: {
    city: "Suphanburi",
    zipCode: "72130",
  },
};
// console.log("object");
console.log(typeof person);
console.log(person);
console.log("============");

console.log("object ==> JSON");
console.log("JSONString");
const jsonString = JSON.stringify(person); //ข้อความ 
console.log(jsonString);
console.log(typeof jsonString);

console.log("JSON ==> object");
const parsedPerson = JSON.parse(jsonString);
console.log(parsedPerson);
console.log(typeof parsedPerson);

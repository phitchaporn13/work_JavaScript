// Alt ค้าง พิมพ์96 และปล่อย จะได้ `

console.log("สวัสดีครับ");

// Template literal  ``  ==> ${ variable }
// const name = "paer"
// console.log(` I'm ${ name}`);
// console.log(` I'm ${ name}
//     and 21 years old `);

//Arrow function
function addTwo(num1, num2){
    return num1+num2;
}

// expression funtion เก็บไว้ในตัวแปร
const plusTwo = function (num1, num2) {
    return num1 + num2
 } 

//Arrow funtion => รูปแบบ1
const plusV1 = (num1, num2) => {
    return num1 + num2
}

//Arrow funtion => รูปแบบ2 ไม่มีretrun
const plusTwoVersion2 = (num1, num2) => num1+ num2;

// ขอฟังก์ชั่นแบบ คูณ 4 รูปแบบ version 1-43

// Version 1: Function declaration
function multiply(num1, num2) {
    return num1 * num2;
}

// Version 2: Function expression
const multiplyV2 = function (num1, num2) {
    return num1 * num2;
};

// Version 3: Arrow function แบบมี return
const multiplyV3 = (num1, num2) => {
    return num1 * num2;
};

// Version 4: Arrow function แบบสั้น (return อัตโนมัติ)
const multiplyV4 = (num1, num2) => num1 * num2;




// Spread operator ... ใช้สำหรับการกระจายค่า
let mx = Math.max(2,4,6,8,10);
let mn = Math.min(2,4,6,8,10);

console.log(mx);
console.log(mn);

const numbers = [200,400,600,800,1000];

console.log(Math.max(numbers));
console.log(Math.max(...numbers));

const numOne = [10, 20, 30];
const numTwo = [40, 50, 60];
const total = [...numOne, ...numTwo];

console.log(total);


// Rest parameters ...ใช้สำหรับรวมเป็น Array
function user (...userData) {
    console.log(userData);
}

user("paer",21,"male","student");

function person(firstName, lastName, ...hobbies){
    console.log("FirstName: " + firstName);
    console.log("LastName: " + lastName);
    console.log("Hobbies: " + hobbies);
}
person("Phitchaporn", "Sudta", "programming", "Running");

// Destructuring assignment การแยกค่าออกจาก Array หรือ Object
const foo = ["one", "two", "three"];

const [red, yellow, green] = foo
console.log(red);
console.log(yellow);
console.log(green);

// Destructuring ของ Object
const student = {
    name: "Phitchaporn",
    position: "Student",
    age: 21,
}

console.log(student);


const { name, position, age} = student
console.log(name);
console.log(position);
console.log(age);

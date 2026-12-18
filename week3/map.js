// map() การสร้าง array ใหม่ จาก array เดิม
const numbers = [1, 2, 3];

const doubled =numbers.map( (num) => { return num*2} )
const doubleds =numbers.map(num =>  num*2 )

console.log(doubled) // [ 2, 4, 6 ]
console.log(numbers) // [ 1, 2, 3 ]


// filter()
const computers = [
    {ram: 4, hdd: 100 },
    {ram: 8, hdd: 200 },
    {ram: 16, hdd: 300 },
    {ram: 32, hdd: 400 },
];
const iHaveCpu = computers.filter( (computer) => computer.ram === 32 )
console.log(iHaveCpu); // [ { ram: 32, hdd: 400 } ]


const newCom = computers.filter(
    (com) => com.ram > 16, 
);

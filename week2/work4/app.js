// ให้ Function รับ parameter 1 ตัว ชื่อ `price`
// 3. ภายใน Function ให้ใช้ `console.log()` **แสดงข้อความ** `Total price: <price> THB`
//    - ใช้ **Template Literal** (เครื่องหมาย backtick `` ` ``) และแทรกค่า `price` ด้วย `${ }`
function calculateTotal(price) {
    console.log(`Total price: ${price} THB`);
}

calculateTotal(500);

// Step 3: Function Expression
const applyDiscount = function(discount) {
    console.log(`You saved: ${discount} THB`);
};

applyDiscount(50);
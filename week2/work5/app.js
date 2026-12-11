//  ใน `app.js` ประกาศ Function ด้วยคำสั่ง `function` ชื่อ `processOrder`
// 2. ให้ Function รับ parameter 1 ตัว ชื่อ `callback`
function processOrder(callback) {
    const orderStatus = "จัดส่งสำเร็จแล้ว";
    callback(orderStatus);
}

//  **เรียกใช้** `processOrder` โดยส่ง argument เป็น **Function ที่ไม่มีชื่อ** (anonymous function)
processOrder(function(status) {
    console.log(`สถานะสินค้าของคุณ: ${status}`);
});
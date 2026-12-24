// 逻辑赋值运算符的运算规则。


let x = 0
x ||= 4 // 如果第一个值为 false，则分配第二个值。
console.log(x) // 4

x &&= 5 // 如果第一个值为 true，则分配第二个值。
console.log(x) // 5

x = null
x ??= 8 // 如果第一个值 undefined 或为 null，则分配第二个值。
console.log(x) // 8

// var 和 let 修饰的变量，作用域有所不同。


// 声明变量。
var x = 10
// 此处 x 为 10。
console.log(x) // 10
{
    var x = 6
    // 此处 x 为 6。
    console.log(x) // 6
}
// 此处 x 为 6。
console.log(x) // 6

var y = 10
// 此处 y 为 10。
console.log(y) // 10
{
    let y = 6
    // 此处 y 为 6。
    console.log(y) // 6
}
// 此处 y 为 10。
console.log(y) // 10

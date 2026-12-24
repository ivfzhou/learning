// this 和 globalThis 的表现。


// 顶层 this 等于 module.exports。
// 浏览器脚本顶层 this 是 window。
console.log(module.exports) // {}
console.log(this) // {}

// globalThis 是一个标准化的、指向全局对象的统一入口。
// let、const 声明的变量永远不会成为全局对象的属性。
let abc = 'abc'
console.log(globalThis.abc) // undefined

console.log(globalThis) // ...

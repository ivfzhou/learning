// 函数内 this 的表现。


"use strict";

function fn() {
    // 非严格模式，this → 全局对象（浏览器里是 window，Node 里是 global）。
    // 严格模式，this → undefined。
    console.log(this)
}

fn()

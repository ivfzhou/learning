// 使用标签函数。


// 标签函数。
// strings：模板中所有静态文本片段组成的数组。
// ...values：所有 ${} 插值表达式的值。
function safeHTML(strings, ...values) {
    // strings.raw 是原始字符串数组（不做转义处理）。
    return strings.reduce((result, str, i) => {
        const value = values[i]
            ? String(values[i])
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/`/g, '&#96;')
            : ''
        return result + str + value
    }, '')
}

const userInput = '<script>alert("XSS Attack")</script>';
const html = safeHTML`<div>${userInput}</div>` // 函数名后面直接跟一个模板字符串（不带括号）时，JS 会以特殊方式把模板拆成参数传给它。
console.log(html) // <div>&lt;script&gt;alert(&quot;XSS Attack&quot;)&lt;/script&gt;</div>

// 导入导出的规则。


// 默认导入。
import anyDefualtName from './export-2.js'
console.log(anyDefualtName) // { aKey: 'aValue' }

// 命名导入。
import { aValue } from './export-2.js'
console.log(aValue) // a

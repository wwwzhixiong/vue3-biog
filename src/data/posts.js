export const posts = [
  {
    slug: '2022前端高频面试题',
    title: '2022前端高频面试题',
    date: '2022-12-01',
    year: '2022',
    month: '12',
    day: '01',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1gipeuibk9fj20zk0m8ay2.jpg',
    excerpt: 'Vue的生命周期beforeCreate created beforMount...',
    words: '40k',
    readingTime: '37 分钟',
    tags: ['面试', '前端', 'Vue'],
    category: '前端',
    content: `
# Vue的生命周期

## beforeCreate
实例刚刚创建，el 和 data 都没有初始化，不能访问 data 和 methods

## created
实例已经创建完成，data 和 methods 已经初始化完成，可以访问，但模板未生成

## beforeMount
模板已生成，但未挂载到页面上

## mounted
模板已挂载到页面上，可以获取到 DOM 元素

## beforeUpdate
数据更新前，DOM 未更新

## updated
数据更新后，DOM 已更新

## beforeDestroy
实例销毁前，实例仍然完全可用

## destroyed
实例销毁后

---

# Vue 组件通讯方式

## 父子组件通讯

### Props / $emit
父组件通过 props 向子组件传递数据，子组件通过 $emit 向父组件emit事件

### $parent / $children
通过 $parent 可以访问父组件实例，通过 $children 可以访问子组件实例数组

### $refs
通过给子组件设置 ref 属性，可以在父组件中通过 this.$refs.xxx 访问子组件

## 跨级组件通讯

### $attrs / $listeners
$attrs 包含了父组件传递给子组件的非 props 属性，$listeners 包含了父组件传递给子组件的非原生事件

### provide / inject
父组件通过 provide 提供数据，子组件通过 inject 注入数据

### Event Bus
通过创建一个空的 Vue 实例作为事件中心，通过 $on 监听事件，$emit 触发事件

---

# ES6 新特性

## let 和 const
- let 声明变量，const 声明常量
- 都不存在变量提升，都存在块级作用域
- const 声明的对象不能修改，但对象的属性可以修改

## 箭头函数
- 箭头函数没有自己的 this，继承外层作用域的 this
- 箭头函数没有 arguments 对象
- 箭头函数不能作为构造函数

## Promise
Promise 是异步编程的一种解决方案，有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败）

\`\`\`javascript
new Promise((resolve, reject) => {
  resolve('success')
  // reject('error')
}).then(res => {
  console.log(res)
}).catch(err => {
  console.log(err)
})
\`\`\`

## async / await
async 函数是 Generator 函数的语法糖，await 等待 Promise 对象的结果

---

# HTTP 相关

## HTTP 状态码

1xx：信息状态码
- 100 Continue
- 101 Switching Protocols

2xx：成功状态码
- 200 OK
- 201 Created
- 204 No Content

3xx：重定向状态码
- 301 Moved Permanently
- 302 Found
- 304 Not Modified

4xx：客户端错误状态码
- 400 Bad Request
- 401 Unauthorized
- 403 Forbidden
- 404 Not Found

5xx：服务器错误状态码
- 500 Internal Server Error
- 502 Bad Gateway
- 503 Service Unavailable

## GET 和 POST 的区别

1. GET 请求参数放在 URL 中，POST 请求参数放在请求体中
2. GET 请求参数长度有限制，POST 请求参数长度没有限制
3. GET 请求不安全，POST 请求相对安全
4. GET 请求会被浏览器缓存，POST 请求不会被浏览器缓存
5. GET 请求产生一个 TCP 数据包，POST 请求产生两个 TCP 数据包

---

# 浏览器相关

## 浏览器的缓存机制

### 强缓存
- Cache-Control: max-age=3600
- Expires: Wed, 21 Oct 2022 07:28:00 GMT

### 协商缓存
- Last-Modified / If-Modified-Since
- ETag / If-None-Match

---

# 手写代码

## 防抖

\`\`\`javascript
function debounce(fn, delay) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}
\`\`\`

## 节流

\`\`\`javascript
function throttle(fn, delay) {
  let timer = null
  return function(...args) {
    if (timer) return
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}
\`\`\`

## 深拷贝

\`\`\`javascript
function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj
  if (map.has(obj)) return map.get(obj)
  
  const clone = Array.isArray(obj) ? [] : {}
  map.set(obj, clone)
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key], map)
    }
  }
  return clone
}
\`\`\`
`
  },
  {
    slug: '陋室铭',
    title: '陋室铭————刘禹锡',
    date: '2022-09-18',
    year: '2022',
    month: '09',
    day: '18',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1giph4lm9i7j20zk0m84qp.jpg',
    excerpt: '山不在高，有仙则名。水不在深，有龙则灵。斯是陋室，惟吾德馨。',
    words: '99',
    readingTime: '1 分钟',
    tags: ['古文', '刘禹锡'],
    category: '文学',
    content: `
山不在高，有仙则名。
水不在深，有龙则灵。
斯是陋室，惟吾德馨。
苔痕上阶绿，草色入帘青。
谈笑有鸿儒，往来无白丁。
可以调素琴，阅金经。
无丝竹之乱耳，无案牍之劳形。
南阳诸葛庐，西蜀子云亭。
孔子云：何陋之有？
`
  },
  {
    slug: '数组的一些方法',
    title: '数组的一些方法',
    date: '2022-09-16',
    year: '2022',
    month: '09',
    day: '16',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1gipetlbztpj20zk0m84qp.jpg',
    excerpt: '数组的方法\n数组常见的方法有：操作方法、排序方法、转换方法、迭代方法',
    words: '2.5k',
    readingTime: '2 分钟',
    tags: ['JavaScript', '数组'],
    category: '前端',
    content: `
# 数组的方法

数组常见的方法有：操作方法、排序方法、转换方法、迭代方法

## 操作方法

### push()
接收任意数量的参数，并将它们添加到数组末尾，返回数组的最新长度

### unshift()
在数组开头添加任意多个值，然后返回新的数组长度

### pop()
删除数组的最后一项，同时减少数组的 length 值，返回被删除的项

### shift()
删除数组的第一项，同时减少数组的 length 值，返回被删除的项

### splice()
传入两个参数，分别是开始位置，删除元素的数量，返回包含删除元素的数组

### indexOf()
返回要查找的元素在数组中的位置，如果没找到则返回 -1

### includes()
返回布尔值，表示数组是否包含指定的值

## 迭代方法

### forEach()
对数组中的每一项运行传入的函数，没有返回值

### map()
对数组中的每一项运行传入的函数，返回每次函数调用的结果组成的数组

### filter()
对数组中的每一项运行传入的函数，返回该函数返回 true 的项组成的数组

### find()
返回数组中第一个满足条件的元素，如果没有找到则返回 undefined

### some()
对数组中的每一项运行传入的函数，如果有一项返回 true，则返回 true

### every()
对数组中的每一项运行传入的函数，如果所有项都返回 true，则返回 true

## 转换方法

### join()
将数组中的所有元素转换为一个字符串，默认使用逗号分隔

### concat()
合并两个或多个数组，返回一个新数组

### slice()
返回一个新数组，包含从 start 到 end（不包括 end）的元素

## 排序方法

### reverse()
反转数组元素的顺序

### sort()
对数组元素进行排序，默认按照字符串 Unicode 码点排序
`
  },
  {
    slug: '关于虚拟DOM',
    title: '关于虚拟DOM',
    date: '2022-09-15',
    year: '2022',
    month: '09',
    day: '15',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1gicitht3xtj20zk0m8k5v.jpg',
    excerpt: '什么是虚拟DOM:\n用 JavaScript 对象表示 DOM 信息和结构，更新后使之与真实dom保持同步，同步过程就是协调，核心是diff算法',
    words: '679',
    readingTime: '1 分钟',
    tags: ['Vue', '虚拟DOM'],
    category: '前端',
    content: `
# 什么是虚拟DOM

用 JavaScript 对象表示 DOM 信息和结构，更新后使之与真实 dom 保持同步，同步过程就是协调，核心是 diff 算法

# 为什么要用虚拟DOM

DOM 操作很慢，轻微的操作都可能导致页面重新排版，非常耗性能。相对于 DOM 对象，js 对象处理起来更快，js 的计算很快，所以我们可以借助于 js 和 DOM 之间的映射关系，可以更少的操作 DOM

# 虚拟DOM的实现原理

虚拟 DOM 的实现原理主要包括以下三部分：

1. 用 JavaScript 对象模拟真实 DOM 树，对真实 DOM 进行抽象
2. 通过 diff 算法比较两个虚拟 DOM 树的差异
3. 使用 patch 算法将差异更新到真实 DOM 上

# Vue 中的虚拟 DOM

Vue 2.0 引入了虚拟 DOM，Vue 中的虚拟 DOM 是基于 snabbdom 库实现的

## createElement

\`\`\`javascript
render(h, data) {
  return h('div', {
    class: 'container'
  }, [
    h('h1', '标题'),
    h('p', '内容')
  ])
}
\`\`\`

## 模板编译

Vue 模板会被编译成 render 函数，render 函数返回虚拟 DOM 树
`
  },
  {
    slug: '关于promise',
    title: '关于promise',
    date: '2022-09-13',
    year: '2022',
    month: '09',
    day: '13',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1gicm0n457cj20zk0m8e81.jpg',
    excerpt: '在我们的项目中会遇到许多代码嵌套，层级调用的关系，这样会导致代码难以维护,有了Promise对象，就可以将异步操作以同步操作的流程表达出来',
    words: '1.9k',
    readingTime: '2 分钟',
    tags: ['JavaScript', 'Promise'],
    category: '前端',
    content: `
# 关于 Promise

在我们的项目中会遇到许多代码嵌套，层级调用的关系，这样会导致代码难以维护，有了 Promise 对象，就可以将异步操作以同步操作的流程表达出来，避免了层层嵌套的回调函数。此外，Promise 对象提供统一的接口，使得控制异步操作更加容易。

## Promise 三种状态

- pending: 初始状态，既不是成功，也不是失败状态
- fulfilled: 意味着操作成功完成
- rejected: 意味着操作失败

## Promise 基本用法

\`\`\`javascript
testPromise() {
  new Promise(function (resolve, reject) {
    resolve("调用成功");
    // reject("调用失败");
  }).then(function (res) {
    console.log(res);
  }).catch(function (err) {
    console.log(err);
  })
}
\`\`\`

## Promise 静态方法

### Promise.all()

Promise.all() 方法接收一个 Promise 实例数组，返回一个新的 Promise 实例
当数组中所有 Promise 实例都变成 fulfilled 状态时，返回的 Promise 实例才会变成 fulfilled 状态
当数组中有一个 Promise 实例变成 rejected 状态时，返回的 Promise 实例会变成 rejected 状态

\`\`\`javascript
Promise.all([promise1, promise2, promise3]).then(res => {
  console.log(res);
})
\`\`\`

### Promise.race()

Promise.race() 方法同样接收一个 Promise 实例数组，返回一个新的 Promise 实例
当数组中有一个 Promise 实例率先改变状态时，返回的 Promise 实例就会变成那个状态

### Promise.resolve()

Promise.resolve() 方法返回一个 fulfilled 状态的 Promise 实例

### Promise.reject()

Promise.reject() 方法返回一个 rejected 状态的 Promise 实例

## async / await

async 函数是 Generator 函数的语法糖，async 函数返回一个 Promise 对象

\`\`\`javascript
async function test() {
  const res = await promise;
  console.log(res);
}
\`\`\`
`
  },
  {
    slug: 'makedown语法',
    title: "MakeDown语法'",
    date: '2020-10-01',
    year: '2020',
    month: '10',
    day: '01',
    cover: 'https://tva4.sinaimg.cn/mw690/6833939bly1gipeyvx1d4j20zk0m8hdt.jpg',
    excerpt: '# 一级标题\n## 二级标题\n### 三级标题',
    words: '840',
    readingTime: '1 分钟',
    tags: ['Markdown'],
    category: '工具',
    content: `
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题

---

# 分割线

---

# 列表

## 无序列表

- 项目1
- 项目2
- 项目3

## 有序列表

1. 项目1
2. 项目2
3. 项目3

# 引用

> 这是引用

# 代码

## 行内代码

\`console.log('Hello World')\`

## 代码块

\`\`\`javascript
function test() {
  console.log('Hello World');
}
\`\`\`

# 链接

[链接文字](https://example.com)

# 图片

![图片描述](https://example.com/image.jpg)

# 强调

**粗体**

*斜体*

~~删除线~~

# 表格

| 表头1 | 表头2 | 表头3 |
| ----- | ----- | ----- |
| 内容1 | 内容2 | 内容3 |
| 内容4 | 内容5 | 内容6 |

# 任务列表

- [x] 已完成
- [ ] 未完成
`
  }
]

export const tags = [
  { name: '前端', count: 4 },
  { name: 'Vue', count: 2 },
  { name: 'JavaScript', count: 2 },
  { name: '面试', count: 1 },
  { name: '数组', count: 1 },
  { name: 'Promise', count: 1 },
  { name: '虚拟DOM', count: 1 },
  { name: 'Markdown', count: 1 },
  { name: '古文', count: 1 },
  { name: '刘禹锡', count: 1 },
  { name: '工具', count: 1 }
]

export const categories = [
  { name: '前端', count: 4 },
  { name: '文学', count: 1 },
  { name: '工具', count: 1 }
]

export const siteInfo = {
  title: 'Mondy',
  author: 'zhixiong',
  description: 'zhixiong 的技术博客',
  postsCount: 6,
  wordsCount: '46k',
  readingTime: '42 分钟',
  since: 2010
}

export const headerImages = [
  'https://tva4.sinaimg.cn/large/6833939bly1gipexw3o58j20zk0m8e81.jpg',
  'https://tva4.sinaimg.cn/large/6833939bly1giclhnx9glj20zk0m8npd.jpg',
  'https://tva4.sinaimg.cn/large/6833939bly1gipexj2jgzj20zk0m8b09.jpg',
  'https://tva4.sinaimg.cn/large/6833939bly1gicitcxhpij20zk0m8hdt.jpg',
  'https://tva4.sinaimg.cn/large/6833939bly1giclfb3vzhj20zk0m8wny.jpg',
  'https://tva4.sinaimg.cn/large/6833939bly1gipexe4oykj20zk0m87ji.jpg'
]

export const socialLinks = [
  { name: 'github', url: 'https://github.com/wwwzhixiong', icon: 'github' },
  { name: 'twitter', url: 'https://twitter.com/hixing_z', icon: 'twitter' },
  { name: 'music', url: 'https://music.163.com/#/user/home?id=128277066', icon: 'cloud-music' },
  { name: 'weibo', url: 'https://weibo.com/u/6084485385', icon: 'weibo' },
  { name: 'instagram', url: 'https://instagram.com/moyushi.aa', icon: 'instagram' }
]

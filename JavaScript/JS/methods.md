# 📘 JavaScript Array Methods Explained Clearly (map, filter, reduce, some, forEach, etc.)

This guide explains important array methods in a **simple and practical way**.

We will cover:

- forEach
- map
- filter
- reduce
- some
- every
- find
- includes
- difference between them
- when to use what

---

# 🔹 1️⃣ forEach()

### 👉 Purpose:
Run something for each item.  
Does NOT return a new array.

---

### Example:

```js
const numbers = [1, 2, 3, 4];

numbers.forEach((num) => {
  console.log(num * 2);
});
```

Output:
```
2
4
6
8
```

Important:

- forEach returns `undefined`
- Used for side effects (logging, updating external variable)

---

# 🔹 2️⃣ map()

### 👉 Purpose:
Create a new array by transforming each element.

---

### Example:

```js
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((num) => {
  return num * 2;
});

console.log(doubled);
```

Output:
```
[2, 4, 6, 8]
```

Important:

✔ Returns new array  
✔ Does NOT modify original  

---

# 🔹 3️⃣ filter()

### 👉 Purpose:
Create a new array with elements that match condition.

---

### Example:

```js
const numbers = [1, 2, 3, 4, 5];

const even = numbers.filter((num) => {
  return num % 2 === 0;
});

console.log(even);
```

Output:
```
[2, 4]
```

Important:

✔ Returns new array  
✔ Keeps only matching items  

---

# 🔹 4️⃣ reduce()

### 👉 Purpose:
Convert an array into a single value.

Single value can be:

- Number (sum)
- Object
- Array
- String
- Anything

---

### 🔹 Syntax

```js
array.reduce((acc, current) => {
  return something;
}, initialValue);
```

---

### Parts Explanation

| Part | Meaning |
|------|----------|
| acc | Accumulator (stores result) |
| current | Current array element |
| initialValue | Starting value of accumulator |

---


### Example: Sum of numbers

```js
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce((acc, current) => {
  return acc + current;
}, 0);

console.log(sum);
```

Output:
```
10
```

Explanation:

- acc = accumulator
- current = current item
- 0 = initial value

---

### Another Example: Count occurrences

```js
const fruits = ["apple", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count);
```

Output:
```
{ apple: 2, banana: 1 }
```

---

# 🔹 5️⃣ some()

### 👉 Purpose:
Check if at least one item matches condition.

---

```js
const numbers = [1, 2, 3, 4];

const hasEven = numbers.some((num) => num % 2 === 0);

console.log(hasEven);
```

Output:
```
true
```

Stops early when found.

---

# 🔹 6️⃣ every()

### 👉 Purpose:
Check if all items match condition.

---

```js
const numbers = [2, 4, 6];

const allEven = numbers.every((num) => num % 2 === 0);

console.log(allEven);
```

Output:
```
true
```

---

# 🔹 7️⃣ find()

### 👉 Purpose:
Return first matching element.

---

```js
const users = [
  { id: 1 },
  { id: 2 },
  { id: 3 }
];

const user = users.find((u) => u.id === 2);

console.log(user);
```

Output:
```
{ id: 2 }
```

Returns first match only.

---

# 🔹 8️⃣ includes()

### 👉 Purpose:
Check if value exists in array.

---

```js
const arr = [1, 2, 3];

console.log(arr.includes(2));
```

Output:
```
true
```

---

# 🔹 9️⃣ Difference Summary

| Method | Returns | Use For |
|--------|----------|---------|
| forEach | undefined | Side effects |
| map | New array | Transform data |
| filter | New array | Select items |
| reduce | Single value | Aggregate |
| some | Boolean | At least one match |
| every | Boolean | All match |
| find | Single item | First match |

---

# 🔹 🔟 Real Project Example

Suppose:

```js
const products = [
  { name: "Shirt", price: 100, inStock: true },
  { name: "Pant", price: 200, inStock: false },
  { name: "Shoes", price: 300, inStock: true }
];
```

### Get only in-stock products

```js
const available = products.filter(p => p.inStock);
```

---

### Increase price by 10%

```js
const updated = products.map(p => ({
  ...p,
  price: p.price * 1.1
}));
```

---

### Calculate total price

```js
const total = products.reduce((acc, p) => acc + p.price, 0);
```

---

# 🔹 1️⃣1️⃣ Performance Note

✔ map/filter create new arrays  
✔ reduce powerful but can be complex  
✔ some/every stop early (better performance)  

---

# 🎯 Final Simple Understanding

Think like this:

- forEach → Do something
- map → Transform
- filter → Select
- reduce → Combine
- some → Check one
- every → Check all
- find → Get first match

---

# 🏁 One-Line Summary

> JavaScript array methods allow you to efficiently iterate, transform, filter, and aggregate data in a clean and functional way.

---

End of Document.
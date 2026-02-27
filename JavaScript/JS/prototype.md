# 📘 JavaScript Prototype Explained 

This guide explains Prototype in JavaScript in a structured way.

---

# 🔹 1️⃣ What is Prototype?

JavaScript is a **prototype-based language**.

> Prototype is an object from which other objects inherit properties and methods.

Every JavaScript object has an internal hidden property:

```
[[Prototype]]
```

In browsers, we can access it using:

```
__proto__
```

---

## Simple Meaning

Prototype is the mechanism that allows objects to share properties and methods.

Instead of copying methods into every object, JavaScript links objects together.

---

# 🔹 2️⃣ Why Do We Need Prototype?

### Problem Without Prototype

Imagine this:

```js
function User(name) {
  this.name = name;
  this.sayHi = function () {
    console.log("Hi");
  };
}

const u1 = new User("Sonu");
const u2 = new User("Rahul");
```

⚠ Problem:

- Every object gets its own copy of `sayHi`
- Memory waste
- Not scalable

---

### Solution With Prototype

```js
function User(name) {
  this.name = name;
}

User.prototype.sayHi = function () {
  console.log("Hi");
};

const u1 = new User("Sonu");
const u2 = new User("Rahul");
```

Now:

- `sayHi` exists only once in memory
- Both objects share it

👉 Prototype saves memory and enables inheritance.

---

# 🔹 3️⃣ How Prototype Works Internally

When you create an object using `new`:

```js
const u1 = new User("Sonu");
```

Internally JavaScript does:

1️⃣ Creates empty object `{}`  
2️⃣ Sets `this` to that object  
3️⃣ Links object’s `__proto__` to `User.prototype`  
4️⃣ Executes constructor  
5️⃣ Returns object  

So:

```
u1.__proto__ === User.prototype
```

---

# 🔹 4️⃣ Prototype Chain (Property Lookup System)

When accessing:

```js
u1.sayHi();
```

JavaScript searches in this order:

```
u1
↓
User.prototype
↓
Object.prototype
↓
null
```

This is called:

> Prototype Chain

If property not found → JS moves up chain.

---

# 🔹 5️⃣ Example 1 – Method Sharing

```js
function Car(brand) {
  this.brand = brand;
}

Car.prototype.drive = function () {
  console.log(this.brand + " is driving");
};

const c1 = new Car("BMW");
const c2 = new Car("Audi");

c1.drive();
c2.drive();
```

### Output

```
BMW is driving
Audi is driving
```

✔ `drive` is shared  
✔ Memory efficient  
✔ Clean inheritance  

---

# 🔹 6️⃣ Example 2 – Object.create()

```js
const parent = {
  greet() {
    console.log("Hello");
  }
};

const child = Object.create(parent);

child.greet();
```

### Output

```
Hello
```

Here:

```
child.__proto__ = parent
```

Child inherits method from parent.

---

# 🔹 7️⃣ prototype vs __proto__ Difference

| prototype | __proto__ |
|------------|------------|
| Property of constructor function | Property of object |
| Used to define shared methods | Used to access parent |
| Controls inheritance | Points to parent object |

Example:

```js
function Person() {}

const p = new Person();

console.log(p.__proto__ === Person.prototype); // true
```

---

# 🔹 8️⃣ When Should We Use Prototype?

Use prototype when:

✔ Creating multiple objects from constructor  
✔ Sharing methods between instances  
✔ Optimizing memory  
✔ Implementing inheritance  
✔ Building reusable logic  

In modern JavaScript, `class` internally uses prototype.

---

# 🔹 9️⃣ Class Syntax (Behind the Scenes)

```js
class User {
  constructor(name) {
    this.name = name;
  }

  sayHi() {
    console.log("Hi");
  }
}
```

Behind the scenes:

```
sayHi → User.prototype.sayHi
```

Class is just syntactic sugar over prototype.

---

# 🔹 1️⃣0️⃣ Real Internal Model

Internally objects look like:

```
Object {
   properties...
   [[Prototype]] → parent object
}
```

JavaScript engine uses:

```
Lexical Environment
Execution Context
Prototype Chain
```

Together to resolve variables and properties.

---

# 🔹 1️⃣1️⃣ Key Interview Points

✔ JavaScript uses prototype-based inheritance  
✔ Every object has internal [[Prototype]]  
✔ Functions have `prototype` property  
✔ `new` links object to constructor’s prototype  
✔ Property lookup follows prototype chain  

---

# 🎯 Final Simple Understanding

Prototype is:

1️⃣ A shared object  
2️⃣ Used for inheritance  
3️⃣ Used to reduce memory duplication  
4️⃣ JavaScript’s property lookup mechanism  

Without prototype:

JavaScript inheritance would not exist.

---

# 🏁 One-Line Summary

> Prototype is the mechanism in JavaScript that allows objects to inherit properties and methods from other objects through a linked chain.

---

End of Document.
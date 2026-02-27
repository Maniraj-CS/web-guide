# 📘 TypeScript Classes Explained (Beginner → Advanced)

This guide explains **Classes in TypeScript** clearly and deeply.

We will cover:

- What is a class?
- Why use classes?
- Constructor
- Access modifiers (public, private, protected)
- readonly
- Parameter properties
- Methods
- Getter & Setter
- Static properties
- Inheritance
- super
- Method overriding
- Abstract classes
- Interfaces with classes
- Best practices (Production style)

---

# 🔹 1️⃣ What is a Class?

A class is:

> A blueprint to create objects.

It defines:

- Properties (data)
- Methods (functions)

---

# 🔹 2️⃣ Basic Class Example

```ts
class User {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hello, ${this.name}`;
  }
}

const user1 = new User("Sonu", 20);
console.log(user1.greet());
```

---

# 🔹 3️⃣ Constructor

The constructor:

> Runs automatically when you create an object.

```ts
constructor(name: string, age: number) {
  this.name = name;
  this.age = age;
}
```

It initializes properties.

---

# 🔹 4️⃣ Access Modifiers

TypeScript gives 3 main modifiers:

| Modifier | Accessible Where? |
|----------|-------------------|
| public | Everywhere |
| private | Only inside class |
| protected | Class + child classes |

---

## Example:

```ts
class Person {
  public name: string;
  private salary: number;
  protected age: number;

  constructor(name: string, salary: number, age: number) {
    this.name = name;
    this.salary = salary;
    this.age = age;
  }
}
```

`salary` cannot be accessed outside.

---

# 🔹 5️⃣ Parameter Properties (Shortcut)

Instead of:

```ts
class User {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}
```

You can write:

```ts
class User {
  constructor(public name: string) {}
}
```

Cleaner.

---

# 🔹 6️⃣ readonly Properties

```ts
class Car {
  readonly brand: string;

  constructor(brand: string) {
    this.brand = brand;
  }
}
```

After initialization, cannot change.

---

# 🔹 7️⃣ Methods

```ts
class MathUtil {
  add(a: number, b: number): number {
    return a + b;
  }
}
```

Methods define behavior.

---

# 🔹 8️⃣ Getter & Setter

Used to control property access.

```ts
class Account {
  private _balance: number = 0;

  get balance(): number {
    return this._balance;
  }

  set balance(value: number) {
    if (value < 0) {
      throw new Error("Balance cannot be negative");
    }
    this._balance = value;
  }
}
```

Usage:

```ts
const acc = new Account();
acc.balance = 100;
console.log(acc.balance);
```

Looks like property, works like method.

---

# 🔹 9️⃣ Static Properties & Methods

Belong to class, not instance.

```ts
class Config {
  static appName = "MyApp";

  static getVersion() {
    return "1.0";
  }
}

console.log(Config.appName);
```

No need to create object.

---

# 🔹 🔟 Inheritance

Inheritance means:

> One class extends another class.

```ts
class Animal {
  constructor(public name: string) {}

  speak() {
    console.log("Animal sound");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Woof!");
  }
}

const dog = new Dog("Tommy");
dog.speak();
dog.bark();
```

---

# 🔹 1️⃣1️⃣ super Keyword

Used inside child class to call parent constructor.

```ts
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name); // call parent constructor
  }
}
```

You must call `super()` before using `this`.

---

# 🔹 1️⃣2️⃣ Method Overriding

Child class can override parent method.

```ts
class Dog extends Animal {
  speak() {
    console.log("Dog barking");
  }
}
```

Now `dog.speak()` runs overridden method.

---

# 🔹 1️⃣3️⃣ Abstract Classes

Abstract classes:

> Cannot be instantiated directly.

```ts
abstract class Shape {
  abstract area(): number;

  print() {
    console.log("Shape printed");
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}
```

---

# 🔹 1️⃣4️⃣ Interface with Class

```ts
interface Vehicle {
  start(): void;
}

class Bike implements Vehicle {
  start() {
    console.log("Bike started");
  }
}
```

Interface defines structure.
Class implements it.

---

# 🔹 1️⃣5️⃣ Private vs Protected Difference

```ts
class Parent {
  protected age = 20;
}

class Child extends Parent {
  showAge() {
    console.log(this.age); // allowed
  }
}
```

Protected works in child.
Private does not.

---

# 🔹 1️⃣6️⃣ Real Production Example

```ts
class BaseRepository<T> {
  constructor(private model: T) {}

  findAll(): T {
    return this.model;
  }
}
```

Used in backend architecture (like your Go + TS stack thinking).

---

# 🔹 1️⃣7️⃣ Best Practices

✔ Keep classes focused  
✔ Use private fields  
✔ Use getters/setters carefully  
✔ Prefer composition over deep inheritance  
✔ Use abstract classes for base logic  
✔ Use interfaces for contracts  

---

# 🎯 Final Simple Understanding

A TypeScript class gives:

1️⃣ Structure  
2️⃣ Type safety  
3️⃣ Encapsulation  
4️⃣ Inheritance  
5️⃣ Controlled access  

---

# 🏁 One-Line Summary

> TypeScript classes provide a structured, type-safe way to create reusable and extendable object blueprints using constructors, access modifiers, inheritance, and advanced features like abstract classes and interfaces.

---

End of Document.
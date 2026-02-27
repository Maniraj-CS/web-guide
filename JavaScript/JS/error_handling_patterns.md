# 📘 JavaScript Error Handling Patterns (Beginner → Production Level)

This guide explains **Error Handling Patterns** clearly and practically.

We will understand:

- What is an error?
- Types of errors
- try/catch
- Promise error handling
- async/await patterns
- Global error handling
- Custom error classes
- API error handling (backend + frontend)
- Production best practices

---

# 🔹 1️⃣ What is an Error?

An error is:

> Something unexpected that breaks normal program flow.

Example:

```js
console.log(user.name); // user not defined
```

JavaScript throws an error.

---

# 🔹 2️⃣ Types of Errors

## 1️⃣ Syntax Error
Code is invalid.

```js
let = 5; ❌
```

---

## 2️⃣ Runtime Error
Code runs but crashes.

```js
let user;
console.log(user.name); ❌
```

---

## 3️⃣ Logical Error
Code runs but gives wrong result.

```js
function add(a, b) {
  return a - b; ❌
}
```

---

# 🔹 3️⃣ Basic Pattern: try/catch

```js
try {
  const result = riskyOperation();
  console.log(result);
} catch (error) {
  console.error("Error occurred:", error.message);
}
```

If something throws → catch handles it.

---

# 🔹 4️⃣ Throwing Custom Errors

```js
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero not allowed");
  }
  return a / b;
}
```

---

# 🔹 5️⃣ Promise Error Handling

## Using .catch()

```js
fetch("/api")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error("Failed:", err));
```

If promise rejects → goes to catch.

---

# 🔹 6️⃣ async/await Error Handling (Recommended)

```js
async function getData() {
  try {
    const res = await fetch("/api");

    if (!res.ok) {
      throw new Error("Request failed");
    }

    const data = await res.json();
    return data;

  } catch (err) {
    console.error("Error:", err.message);
  }
}
```

Important:

> Always wrap await calls in try/catch.

---

# 🔹 7️⃣ Error Propagation Pattern

Sometimes you don't handle error here —  
you let it move upward.

```js
async function fetchUser() {
  const res = await fetch("/api/user");
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

async function main() {
  try {
    const user = await fetchUser();
    console.log(user);
  } catch (err) {
    console.error("Handled in main:", err.message);
  }
}
```

Best practice:

> Handle errors at highest meaningful level.

---

# 🔹 8️⃣ Custom Error Class (Advanced Pattern)

```js
class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}
```

Usage:

```js
throw new ApiError("Unauthorized", 401);
```

Better structured error handling.

---

# 🔹 9️⃣ API Error Pattern (Production)

Backend response example:

```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

Frontend handling:

```js
if (!response.ok) {
  const errorData = await response.json();
  throw new Error(errorData.message);
}
```

---

# 🔹 🔟 Global Error Handling (Browser)

```js
window.addEventListener("error", (event) => {
  console.error("Global Error:", event.message);
});
```

---

# 🔹 1️⃣1️⃣ Global Promise Rejection

```js
window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled Promise:", event.reason);
});
```

Important for production monitoring.

---

# 🔹 1️⃣2️⃣ Backend (Node.js) Global Pattern

```js
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});
```

---

# 🔹 1️⃣3️⃣ React Error Boundary Pattern

```js
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>;
    }
    return this.props.children;
  }
}
```

Wrap components with ErrorBoundary.

---

# 🔹 1️⃣4️⃣ Centralized API Handler Pattern

Production style:

```js
async function apiRequest(url, options = {}) {
  try {
    const res = await fetch(url, options);

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Unknown error");
    }

    return await res.json();

  } catch (err) {
    console.error("API Error:", err.message);
    throw err;
  }
}
```

Usage:

```js
try {
  const data = await apiRequest("/api/user");
} catch (err) {
  showToast(err.message);
}
```

Clean & reusable.

---

# 🔹 1️⃣5️⃣ Production Best Practices

✔ Always handle errors  
✔ Use try/catch with async/await  
✔ Centralize API logic  
✔ Throw meaningful errors  
✔ Avoid swallowing errors silently  
✔ Log errors properly  
✔ Show user-friendly messages  

---

# 🔹 1️⃣6️⃣ Common Mistakes

❌ Empty catch blocks  
❌ Not returning inside catch  
❌ Ignoring response.ok  
❌ Mixing try/catch and .then badly  
❌ Swallowing errors silently  

---

# 🎯 Final Simple Understanding

Error handling is:

1️⃣ Catching unexpected failures  
2️⃣ Preventing app crash  
3️⃣ Showing useful message  
4️⃣ Logging for debugging  
5️⃣ Maintaining clean architecture  

---

# 🏁 One-Line Summary

> Error handling is the structured way of detecting, managing, and recovering from runtime problems without crashing the application.

---

End of Document.
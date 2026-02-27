# 📘 Fetch API Explained Clearly (Beginner → Advanced)

This guide explains the **Fetch API** clearly and deeply.

We will understand:

- What is Fetch API?
- Why we use it
- How it works
- Request & Response objects
- GET, POST, PUT, DELETE
- Headers
- JSON handling
- Error handling
- fetch vs axios
- Internal working (Promise + Event Loop)

---

# 🔹 1️⃣ What is Fetch API?

Fetch API is:

> A modern JavaScript method to make HTTP requests.

It is used to:

- Get data from server (GET)
- Send data to server (POST)
- Update data (PUT/PATCH)
- Delete data (DELETE)

---

# 🔹 2️⃣ Basic Syntax

```js
fetch(url, options)
```

- `url` → API endpoint
- `options` → method, headers, body, etc.

Important:

> fetch always returns a Promise.

---

# 🔹 3️⃣ Simple GET Request

```js
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### Explanation

1️⃣ fetch sends request  
2️⃣ Server responds  
3️⃣ response.json() converts response to JSON  
4️⃣ Data printed  

---

# 🔹 4️⃣ Using async/await (Recommended)

```js
async function getData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error:", error);
  }
}
```

Cleaner and production-friendly.

---

# 🔹 5️⃣ Understanding the Response Object

When you do:

```js
const response = await fetch(url);
```

You get a **Response object**, not actual data.

Important properties:

```
response.ok       → true/false
response.status   → HTTP status code
response.headers  → headers
response.json()   → parse JSON
response.text()   → parse text
```

---

# 🔹 6️⃣ Important: fetch Does NOT Reject on 404

Example:

```js
const response = await fetch("/wrong-url");
```

Even if status is 404:

- Promise still resolves
- It does NOT go to catch

You must manually check:

```js
if (!response.ok) {
  throw new Error("Request failed");
}
```

Production best practice.

---

# 🔹 7️⃣ POST Request Example

```js
async function createPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: "Hello",
      body: "World",
      userId: 1
    })
  });

  const data = await response.json();
  console.log(data);
}
```

Explanation:

- method → POST
- headers → content type
- body → JSON string

---

# 🔹 8️⃣ PUT / DELETE Example

## PUT

```js
await fetch("/api/user/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Sonu" })
});
```

## DELETE

```js
await fetch("/api/user/1", {
  method: "DELETE"
});
```

---

# 🔹 9️⃣ fetch vs axios

| Feature | fetch | axios |
|----------|--------|--------|
| Built-in | Yes | No |
| JSON auto parse | No | Yes |
| 404 auto error | No | Yes |
| Interceptors | No | Yes |
| Smaller bundle | Yes | No |

Production:

- Simple project → fetch
- Complex app → axios

---

# 🔹 🔟 How Fetch Works Internally

When you call:

```js
fetch("/api")
```

Internally:

1️⃣ Request sent to browser Web API  
2️⃣ JS continues execution  
3️⃣ When response comes → Promise resolved  
4️⃣ `.then()` or `await` callback goes to Microtask Queue  
5️⃣ Event loop executes it  

Fetch uses:

- Promise
- Microtask queue
- Event loop

---

# 🔹 1️⃣1️⃣ Example – Execution Order

```js
console.log("1");

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(() => console.log("2"));

console.log("3");
```

Output:

```
1
3
2
```

Why?

Because fetch is async.

---

# 🔹 1️⃣2️⃣ Common Mistakes

❌ Forgetting `await response.json()`  
❌ Not checking `response.ok`  
❌ Not handling errors  
❌ Sending object instead of JSON.stringify  

---

# 🔹 1️⃣3️⃣ Production Pattern

```js
async function apiRequest(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}
```

Usage:

```js
try {
  const data = await apiRequest("/api/user");
  console.log(data);
} catch (err) {
  console.error(err);
}
```

Reusable and clean.

---

# 🔹 1️⃣4️⃣ Advanced: Abort Controller (Cancel Request)

```js
const controller = new AbortController();

fetch("/api", { signal: controller.signal });

controller.abort();
```

Used to cancel pending request.

Very important in React.

---

# 🎯 Final Simple Understanding

Fetch API is:

1️⃣ A browser method to make HTTP requests  
2️⃣ Promise-based  
3️⃣ Asynchronous  
4️⃣ Requires manual JSON parsing  
5️⃣ Requires manual error checking  

---

# 🏁 One-Line Summary

> Fetch API is a built-in JavaScript method for making HTTP requests that returns a Promise and works with async/await.

---

End of Document.
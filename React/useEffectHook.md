# 📘 React `useEffect` Explained Clearly (Beginner → Deep → Production)

This guide explains **useEffect** in the clearest and deepest way.

We will understand:

- What is useEffect?
- Why we need it
- What happens without it
- How it works internally
- Dependency array
- Cleanup function
- Common mistakes
- Performance tips
- Memory leak risks

---

# 🔹 1️⃣ What is `useEffect`?

`useEffect` is a React Hook used to handle:

> Side effects in functional components.

Side effects =

- API calls
- Timers
- Event listeners
- Subscriptions
- DOM manipulation

---

# 🔹 2️⃣ Why Do We Need useEffect?

React components must stay pure.

Meaning:

> Rendering should not cause side effects.

Example ❌:

```jsx
export default function App() {
  fetch("/api"); // ❌ bad
  return <div>Hello</div>;
}
```

Problem:

- Every render calls API again.
- Infinite requests.

---

# 🔹 3️⃣ Basic Syntax

```js
useEffect(() => {
  // side effect here
}, [dependencies]);
```

---

# 🔹 4️⃣ Dependency Array Explained

There are 3 cases:

---

## ✅ Case 1: Run once (on mount)

```js
useEffect(() => {
  console.log("Runs once");
}, []);
```

Runs only first render.

Equivalent to componentDidMount.

---

## ✅ Case 2: Run when dependency changes

```js
useEffect(() => {
  console.log("Count changed");
}, [count]);
```

Runs when `count` changes.

---

## ✅ Case 3: Run every render (avoid)

```js
useEffect(() => {
  console.log("Runs every render");
});
```

No dependency array = runs every time.

Usually bad.

---

# 🔹 5️⃣ What Happens Without useEffect?

Example:

```jsx
const [count, setCount] = useState(0);

if (count > 5) {
  console.log("High value");
}
```

This runs during render.

Bad practice.

Correct:

```jsx
useEffect(() => {
  if (count > 5) {
    console.log("High value");
  }
}, [count]);
```

Now it's controlled.

---

# 🔹 6️⃣ How useEffect Works Internally

React rendering process:

1️⃣ Component renders  
2️⃣ DOM updated  
3️⃣ After paint → useEffect runs  

Important:

> useEffect runs AFTER render.

It does not block UI.

---

# 🔹 7️⃣ Cleanup Function (Very Important)

```js
useEffect(() => {
  console.log("Mounted");

  return () => {
    console.log("Cleanup before unmount or re-run");
  };
}, []);
```

Cleanup runs:

- Before component unmount
- Before next effect execution

---

# 🔹 8️⃣ Example: Timer (With Cleanup)

❌ Bad:

```js
useEffect(() => {
  setInterval(() => {
    console.log("Running");
  }, 1000);
}, []);
```

Memory leak.

---

✅ Good:

```js
useEffect(() => {
  const id = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => clearInterval(id);
}, []);
```

---

# 🔹 9️⃣ Example: API Call (Safe Pattern)

```js
useEffect(() => {
  const controller = new AbortController();

  async function fetchData() {
    try {
      const res = await fetch("/api", {
        signal: controller.signal,
      });
      const data = await res.json();
      setData(data);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    }
  }

  fetchData();

  return () => controller.abort();
}, []);
```

Prevents memory leak.

---

# 🔹 🔟 Common Mistakes

❌ Missing dependency  
❌ Infinite loop  

Example:

```js
useEffect(() => {
  setCount(count + 1);
}, [count]); // ❌ infinite loop
```

Why?

- count changes
- effect runs
- count changes again

Loop forever.

---

# 🔹 1️⃣1️⃣ Correct Infinite Loop Prevention

Use condition:

```js
useEffect(() => {
  if (count < 5) {
    setCount(count + 1);
  }
}, [count]);
```

---

# 🔹 1️⃣2️⃣ Performance Optimization

✔ Use correct dependency array  
✔ Avoid unnecessary effects  
✔ Avoid heavy logic inside effect  
✔ Use memoization (useMemo/useCallback)  
✔ Split effects for clarity  

Example:

Bad:

```js
useEffect(() => {
  fetchData();
  addEventListener();
}, []);
```

Better:

```js
useEffect(fetchData, []);
useEffect(addEventListener, []);
```

---

# 🔹 1️⃣3️⃣ Memory Leak Situations

1️⃣ Not clearing intervals  
2️⃣ Not removing event listeners  
3️⃣ Setting state after unmount  
4️⃣ Multiple re-renders causing duplicate subscriptions  

Always cleanup.

---

# 🔹 1️⃣4️⃣ useEffect vs useLayoutEffect

| useEffect | useLayoutEffect |
|------------|----------------|
| Runs after paint | Runs before paint |
| Non-blocking | Blocking |
| Most common | Rare use |

---

# 🔹 1️⃣5️⃣ Mental Model

Think of useEffect like:

```
After render → run this code
Before unmount → clean it
```

---

# 🔹 1️⃣6️⃣ Real Production Checklist

✔ Always define dependency array  
✔ Cleanup subscriptions  
✔ Abort API calls  
✔ Avoid infinite loops  
✔ Split concerns  
✔ Keep effects minimal  

---

# 🎯 Final Understanding

useEffect is:

1️⃣ A way to handle side effects  
2️⃣ Runs after render  
3️⃣ Can clean up resources  
4️⃣ Must be controlled with dependencies  

---

# 🏁 One-Line Summary

> useEffect allows you to run side effects after rendering and clean them up properly to prevent bugs and memory leaks.

---

End of Document.
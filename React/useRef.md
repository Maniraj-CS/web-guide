# 📘 React `useRef` Hook Explained (Beginner → Deep → Production)

This guide explains **useRef** clearly and deeply.

We will understand:

- What is `useRef`?
- Why we need it
- Difference between `useRef` and `useState`
- DOM access
- Storing mutable values
- Avoiding re-renders
- Performance benefits
- Memory leak considerations
- Real production examples

---

# 🔹 1️⃣ What is `useRef`?

`useRef` is a React Hook that:

> Stores a mutable value that persists across renders  
> Without causing re-render when changed.

Basic syntax:

```js
const ref = useRef(initialValue);
```

It returns an object:

```js
{
  current: initialValue
}
```

---

# 🔹 2️⃣ Very Important Difference

## 🔥 useState

- Changing state → causes re-render

## 🔥 useRef

- Changing `.current` → does NOT re-render

---

# 🔹 3️⃣ Why Do We Need useRef?

### Problem Without useRef

Suppose we want to:

- Store previous value
- Access DOM element
- Store timer ID
- Prevent re-render on change

Using state would cause unnecessary re-renders.

useRef solves this.

---

# 🔹 4️⃣ Example 1 – Access DOM Element

```jsx
"use client";
import { useRef } from "react";

export default function InputFocus() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus</button>
    </>
  );
}
```

Explanation:

- React gives DOM element to `inputRef.current`
- We can directly call `.focus()`

---

# 🔹 5️⃣ Example 2 – Store Previous Value

```jsx
import { useEffect, useRef, useState } from "react";

function Example() {
  const [count, setCount] = useState(0);
  const prevCount = useRef(0);

  useEffect(() => {
    prevCount.current = count;
  }, [count]);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount.current}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
```

Important:

- Updating `prevCount.current` does NOT trigger re-render
- Perfect for storing previous values

---

# 🔹 6️⃣ Example 3 – Store Timer ID (Avoid Re-render)

```jsx
import { useRef } from "react";

function Timer() {
  const timerRef = useRef(null);

  const start = () => {
    timerRef.current = setInterval(() => {
      console.log("Running...");
    }, 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
  };

  return (
    <>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}
```

Why not useState?

Because:

- Timer ID change doesn’t affect UI
- No need to re-render

---

# 🔹 7️⃣ How useRef Works Internally

React stores the ref object once.

On re-render:

- It returns the SAME object
- `.current` value persists

Conceptually:

```
Component Instance:
{
  refObject: { current: value }
}
```

---

# 🔹 8️⃣ useRef vs useState

| Feature | useState | useRef |
|----------|----------|--------|
| Triggers re-render | Yes | No |
| Stores value | Yes | Yes |
| Used for UI state | Yes | No |
| Used for mutable storage | No | Yes |
| DOM access | No | Yes |

---

# 🔹 9️⃣ Performance Benefit

If you use useState for non-UI data:

- Unnecessary re-renders happen
- Slower performance

useRef avoids this.

Example:

```js
const renderCount = useRef(0);

renderCount.current++;
```

Does NOT re-render component.

---

# 🔹 🔟 Important Rule

Never directly modify DOM in React unless needed.

useRef should be used carefully.

---

# 🔹 1️⃣1️⃣ Memory Leak Risk?

useRef itself does NOT cause memory leak.

But:

❌ If you store large objects in ref and never clear  
❌ If you store subscriptions and forget cleanup  

It may cause memory issues.

Always cleanup timers & listeners.

---

# 🔹 1️⃣2️⃣ Advanced Example – Prevent Multiple Click

```jsx
function Button() {
  const isClicked = useRef(false);

  const handleClick = () => {
    if (isClicked.current) return;

    isClicked.current = true;
    console.log("Button clicked");

    setTimeout(() => {
      isClicked.current = false;
    }, 2000);
  };

  return <button onClick={handleClick}>Click</button>;
}
```

Used to prevent spam clicking.

---

# 🔹 1️⃣3️⃣ When NOT to Use useRef

❌ When UI must update  
❌ When value affects rendering  

Use state instead.

---

# 🔹 1️⃣4️⃣ Production Best Practices

✔ Use useRef for DOM  
✔ Use useRef for timer IDs  
✔ Use useRef for previous value  
✔ Avoid storing heavy data unnecessarily  
✔ Always cleanup side effects  

---

# 🎯 Final Understanding

useRef is:

1️⃣ A persistent container  
2️⃣ Does not cause re-render  
3️⃣ Useful for DOM and mutable storage  
4️⃣ Good for performance optimization  

---

# 🏁 One-Line Summary

> useRef stores a mutable value that persists across renders without triggering re-renders and is mainly used for DOM access or storing non-UI mutable data.

---

End of Document.
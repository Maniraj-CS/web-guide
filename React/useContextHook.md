# 📘 React `useContext` Hook Explained (Beginner → Deep → Production)

This guide explains **useContext** clearly and deeply.

We will understand:

- What problem useContext solves
- What is Context API
- Why prop drilling is bad
- How useContext works
- Internal mental model
- Performance considerations
- Memory leak considerations
- Real production patterns

---

# 🔹 1️⃣ The Problem: Prop Drilling

Imagine:

```jsx
<App>
  <Layout>
    <Navbar>
      <UserProfile />
    </Navbar>
  </Layout>
</App>
```

You want to pass `user` data to `UserProfile`.

Without Context:

```jsx
<App user={user}>
  <Layout user={user}>
    <Navbar user={user}>
      <UserProfile user={user} />
    </Navbar>
  </Layout>
</App>
```

This is called:

> Prop Drilling

Problems:

❌ Passing props through unnecessary components  
❌ Hard to maintain  
❌ Bad scalability  

---

# 🔹 2️⃣ What is Context?

Context is:

> A way to share data globally across components without passing props manually at every level.

---

# 🔹 3️⃣ Basic Flow of Context

There are 3 steps:

1️⃣ Create Context  
2️⃣ Provide Context  
3️⃣ Consume Context using `useContext`

---

# 🔹 4️⃣ Step 1 – Create Context

```jsx
import { createContext } from "react";

export const UserContext = createContext(null);
```

---

# 🔹 5️⃣ Step 2 – Provide Context

```jsx
import { UserContext } from "./UserContext";

function App() {
  const user = { name: "Sonu" };

  return (
    <UserContext.Provider value={user}>
      <Layout />
    </UserContext.Provider>
  );
}
```

Now all children of `Provider` can access `user`.

---

# 🔹 6️⃣ Step 3 – Consume Context

```jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

function UserProfile() {
  const user = useContext(UserContext);

  return <h1>{user.name}</h1>;
}
```

Now:

✔ No prop drilling  
✔ Clean structure  

---

# 🔹 7️⃣ How `useContext` Works Internally

When React renders:

- Provider stores value in internal tree
- Any component calling `useContext` subscribes to that value
- When value changes → subscribed components re-render

Important:

> Only components using that context re-render.

---

# 🔹 8️⃣ When Context Value Changes

If Provider value changes:

```jsx
<UserContext.Provider value={newUser}>
```

React:

1️⃣ Compares old value  
2️⃣ Notifies consumers  
3️⃣ Re-renders them  

---

# 🔹 9️⃣ Important Performance Warning

If you pass object directly:

```jsx
<UserContext.Provider value={{ name: "Sonu" }}>
```

Every render creates new object → triggers re-render.

Better:

```jsx
const user = useMemo(() => ({ name: "Sonu" }), []);
<UserContext.Provider value={user}>
```

---

# 🔹 🔟 Context + State (Common Pattern)

```jsx
function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />
    </ThemeContext.Provider>
  );
}
```

Consumer:

```jsx
const { theme, setTheme } = useContext(ThemeContext);
```

---

# 🔹 1️⃣1️⃣ Does useContext Cause Memory Leak?

No, directly it does NOT.

But problems happen if:

❌ You store huge objects  
❌ You create new value object every render  
❌ You attach listeners inside provider without cleanup  

Always:

✔ Memoize value  
✔ Cleanup effects  

---

# 🔹 1️⃣2️⃣ When NOT to Use Context

❌ For frequently changing values (like mouse position)  
❌ For deeply performance-sensitive parts  
❌ Instead of proper state management  

Too much context can slow app.

---

# 🔹 1️⃣3️⃣ Context vs Redux/Zustand

Context:

✔ Good for theme, auth, language  
✔ Simple global state  

Redux/Zustand:

✔ Better for complex state  
✔ Better performance control  
✔ Advanced features  

---

# 🔹 1️⃣4️⃣ Real Production Example (Auth Context)

```jsx
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (data) => setUser(data);
  const logout = () => setUser(null);

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
```

Consumer:

```jsx
const { user, login } = useContext(AuthContext);
```

Clean and scalable.

---

# 🔹 1️⃣5️⃣ Common Mistakes

❌ Forgetting Provider  
❌ Not memoizing value  
❌ Using context for everything  
❌ Creating multiple nested providers unnecessarily  

---

# 🔹 1️⃣6️⃣ Performance Optimization Tips

✔ Use separate contexts for separate concerns  
✔ Memoize value  
✔ Avoid passing large objects  
✔ Avoid unnecessary re-renders  

---

# 🔹 1️⃣7️⃣ Mental Model

Think like this:

```
Provider = Global data box
useContext = Access key
```

When box changes → users get update.

---

# 🎯 Final Understanding

useContext is:

1️⃣ A way to avoid prop drilling  
2️⃣ A global data sharing mechanism  
3️⃣ A subscription-based system  
4️⃣ Must be optimized carefully  

---

# 🏁 One-Line Summary

> useContext allows components to access shared global data without prop drilling, and re-renders consumers when the context value changes.

---

End of Document.
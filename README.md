 **SOLID principles** 
---

## 1. Single Responsibility Principle (SRP)

### What it means:
A component or module should do **one thing only** and do it well.

### In React:
Split your logic and UI. For example, a `UserCard` component should only render the user’s info, while a `useUser` hook should handle fetching that info.

### Why it matters:
- Easier to test: You can mock `useUser` separately.
- Easier to reuse: `UserCard` can be used with any user data source.
---

## 2. Open/Closed Principle (OCP)

### What it means:
Your code should be **open for extension**, but **closed for modification**.

### In React:
Design components like `Button` with props like `variant`. You can add new variants without changing the core logic.

### Why it matters:
- Avoids regressions when adding features.
- Makes components flexible and future-proof.
---

## 3. Liskov Substitution Principle (LSP)

### What it means:
You should be able to replace a base type with a subtype without breaking the app.

### In React:
If you have a `FieldProps` interface, both `TextField` and `EmailField` should behave the same way when used in a form builder.

### Why it matters:
- Promotes polymorphism.
- Makes your forms and UI components interchangeable.
---

## 4. Interface Segregation Principle (ISP)

### What it means:
Don’t force components to depend on props they don’t use.

### In React:
Split props into smaller interfaces like `Clickable` and `Linkable`. `Button` uses `onClick`, `Anchor` uses `href`.

### Why it matters:
- Cleaner props.
- Easier to maintain and test.
---

## 5. Dependency Inversion Principle (DIP)

### What it means:
High-level modules shouldn’t depend on low-level details. Both should depend on abstractions.

### In React:
Inject services like `UserService` via interfaces (`IUserService`). Your hook (`useUser`) depends on the interface, not the implementation.

### Why it matters:
- Easy to mock in tests.
- Swap real API with mock or stub without changing logic.

# Evaluasi Pekanan - React Todo App

Project ini adalah implementasi dari **Evaluasi Pekanan (1.6-Evaluasi_Pekanan.md)**.
Aplikasi Todo List yang dibangun menggunakan **React**, **TypeScript**, dan **Vite** dengan styling menggunakan **CSS Modules** dan desain modern (Glassmorphism).

## Fitur Utama (Core Features)

| Requirement | Status | Implementasi |
|box|box|box|
| **Add New Todo** | ✅ Done | Component `TodoForm`, validasi input kosong |
| **Display Todo List** | ✅ Done | Component `TodoList`, rendering dengan `.map` |
| **Toggle Completion** | ✅ Done | Component `TodoItem`, checkbox custom, strikethrough styling |
| **Delete Todo** | ✅ Done | Button delete per item, state removal |
| **Filter Todos** | ✅ Done | Component `TodoFilter`, filtering logic (All, Active, Completed) |

## Fitur Tambahan & Best Practices

1. **Persistent Storage**: Data todo disimpan di `localStorage` agar tidak hilang saat refresh.
2. **Responsive Design**: Layout fleksibel dan aman di mobile.
3. **Strict TypeScript**: Menggunakan interface `Todo`, type `FilterType`, tanpa `any`.
4. **CSS Modules**: Styling terisolasi untuk menghindari konflik class.
5. **Modern UI**: Dark theme dengan efek glassmorphism.

## Struktur Project

```
evaluasi_pekanan/
├── src/
│   ├── components/
│   │   ├── TodoForm.tsx    # Form input
│   │   ├── TodoList.tsx    # List container
│   │   ├── TodoItem.tsx    # Item render
│   │   └── TodoFilter.tsx  # Tombol filter
│   ├── App.tsx             # Main Logic (State & Handlers)
│   ├── App.module.css      # Layout Styles
│   ├── components/Todo.module.css # Component Styles
│   ├── types.ts            # TypeScript Definitions
│   └── main.tsx            # Entry point
```

## Cara Menjalankan Project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Buka browser di alamat yang muncul (biasanya `http://localhost:5173`).

[](https://chatgpt.com/share/6a1ca253-5c4c-83e9-9bd5-3e156a6ba061)

# Zustand store fix

**User:** Anonymous  
**Created:** 5/31/2026 13:17:56  
**Updated:** 5/31/2026 14:54:50  
**Exported:** 5/31/2026 15:03:15  
**Link:** [https://chatgpt.com/c/6a1c7b50-efd4-83e9-b47e-166e988efb73](https://chatgpt.com/c/6a1c7b50-efd4-83e9-b47e-166e988efb73)

## Prompt:

5/31/2026, 2:54:36 PM

porque usas directamente {items:} y no {...state,items:...} como add: (product) => {
set((state) => {
const existing = state.items.find(
(i) => i.id === product.id,
)
// override items[] in ... state copy (state inmutable)
return {
...state, items: existing
? state.items.map((i) =>
i.id === product.id
? { ...i, qty: i.qty + 1 }
: i,
)
: [...state.items, { ...product, qty: 1 }],
}
})
},cual es la diferencia entre ambos y porque useReducer react usa esta forma {...state,items:..} y zustand esta otra {items:...}

## Response:

5/31/2026, 2:54:36 PM

Buena pregunta. La diferencia viene de **cómo React (`useReducer`) y Zustand manejan el estado internamente**.

### En Zustand

Cuando haces:

```ts
set((state) => ({
  items: [...state.items, newItem],
}))
```

Zustand **fusiona (merge)** automáticamente el objeto retornado con el estado actual.

Si tu estado es:

```ts
{
  items: [],
  total: 100,
  user: { name: "Juan" }
}
```

y retornas:

```ts
{
  items: [newItem]
}
```

Zustand internamente hace algo equivalente a:

```ts
{
  ...currentState,
  items: [newItem]
}
```

Por eso no necesitas escribir `...state`.

---

### En useReducer

En cambio, React espera que el reducer devuelva **el estado completo nuevo**.

Si haces:

```ts
function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return {
        items: [...state.items, action.payload],
      }
  }
}
```

perderías todo lo demás:

```ts
{
  total: 100,
  user: { name: "Juan" }
}
```

porque React reemplaza completamente el estado por el objeto retornado.

Por eso debes hacer:

```ts
return {
  ...state,
  items: [...state.items, action.payload],
}
```

---

### Ejemplo comparativo

#### Zustand

```ts
set(() => ({
  count: 1,
}))
```

Estado anterior:

```ts
{
  count: 0,
  user: "Juan"
}
```

Resultado:

```ts
{
  count: 1,
  user: "Juan"
}
```

(`user` se conserva automáticamente)

---

#### useReducer

```ts
return {
  count: 1,
}
```

Estado anterior:

```ts
{
  count: 0,
  user: "Juan"
}
```

Resultado:

```ts
{
  count: 1
}
```

(`user` desaparece)

---

### ¿Entonces está mal hacer `...state` en Zustand?

No está mal, pero normalmente es redundante:

```ts
set((state) => ({
  ...state,
  items: updatedItems,
}))
```

equivale a:

```ts
set(() => ({
  items: updatedItems,
}))
```

La segunda es más idiomática en Zustand.

---

### Ojo con objetos anidados

La fusión automática de Zustand es **superficial (shallow merge)**.

Si tienes:

```ts
{
  cart: {
    items: [],
    total: 0
  }
}
```

y haces:

```ts
set({
  cart: {
    items: [item],
  },
})
```

obtendrás:

```ts
{
  cart: {
    items: [item]
  }
}
```

y `total` se pierde.

Ahí sí necesitas copiar el objeto anidado:

```ts
set((state) => ({
  cart: {
    ...state.cart,
    items: [item],
  },
}))
```

Por eso muchas personas que vienen de Redux o `useReducer` siguen usando `...state` en Zustand por costumbre, aunque para propiedades de primer nivel generalmente no hace falta.

---

Sí, la traducción está bien hecha conceptualmente. Convertiste cada `case` del reducer en una acción de Zustand (`add`, `rest`, `remove`, `clear`) manteniendo la misma lógica inmutable.

Respecto a tu duda:

## 1. ¿`set(() => { return ... })` siempre debe retornar algo?

No.

Hay dos formas válidas de usar `set`:

### Forma 1: pasar un objeto directamente

Cuando no necesitas leer el estado actual:

```ts
clear: () => {
  set({ items: [] })
}
```

o más corto:

```ts
clear: () => set({ items: [] })
```

Esta es la forma ideal para `clear`.

---

### Forma 2: pasar una función

Cuando necesitas acceder al estado actual:

```ts
add: (product) =>
  set((state) => {
    const existing = state.items.find(
      (i) => i.id === product.id,
    )

    return {
      items: ...
    }
  })
```

Aquí sí debes retornar el objeto con los cambios.

---

## 2. ¿Puede la función retornar `void`?

Sí, técnicamente Zustand lo permite.

Por ejemplo:

```ts
set((state) => {
  console.log(state.items)
})
```

No modifica nada porque no retorna ningún cambio.

Es equivalente a:

```ts
set((state) => {
  return undefined
})
```

Pero normalmente no tiene utilidad.

---

## 3. Puedes simplificar mucho tu código

Por ejemplo:

```ts
remove: (id) =>
  set((state) => ({
    items: state.items.filter((i) => i.id !== id),
  })),
```

en vez de:

```ts
remove: (id) => {
  set((state) => {
    return {
      items: state.items.filter((i) => i.id !== id),
    }
  })
}
```

Lo mismo para `add`:

```ts
add: (product) =>
  set((state) => {
    const existing = state.items.find(
      (i) => i.id === product.id,
    )

    return {
      items: existing
        ? state.items.map((i) =>
            i.id === product.id
              ? { ...i, qty: i.qty + 1 }
              : i,
          )
        : [...state.items, { ...product, qty: 1 }],
    }
  }),
```

---

## 4. Un detalle de TypeScript

Tu tipo `CartState` declara:

```ts
type CartState = {
  items: Item[]
  add: (product: Product) => void
  rest: (id: number) => void
  remove: (id: number) => void
}
```

pero en el store también tienes:

```ts
clear: () => {
  set({ items: [] })
}
```

Te falta agregarlo:

```ts
type CartState = {
  items: Item[]
  add: (product: Product) => void
  rest: (id: number) => void
  remove: (id: number) => void
  clear: () => void
}
```

o TypeScript te dará error.

---

La regla práctica en Zustand es:

- **No necesito el estado anterior →** `set({ ... })`
- **Necesito leer/calcular desde el estado anterior →** `set((state) => ({ ... }))`
- Cuando usas la versión con función, normalmente retornas solo las propiedades modificadas (`{ items: ... }`), no `...state`, porque Zustand ya hace el merge superficial por ti.


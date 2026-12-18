const CART_KEY = 'lumera-cart'
export const MAX_QUANTITY = 99

/**
 * localStorage ішіндегі себетті сенімсіз дерек ретінде оқимыз:
 * - JSON.parse в try/catch;
 * - құрылымын тексереміз: { id: string, quantity: бүтін сан 1..99 } нысандарының массиві;
 * - қайталанған id мәндерін біріктіріп, артық өрістерді (мысалы, price) алып тастаймыз;
 * - бүлінген дерек қолданбаны тоқтатпайды, себет тазаланады.
 */
export function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const value = JSON.parse(raw)
    if (!Array.isArray(value)) throw new Error('bad shape')

    const byId = new Map()
    for (const item of value) {
      const valid =
        item &&
        typeof item.id === 'string' &&
        item.id.length > 0 &&
        item.id.length <= 64 &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1 &&
        item.quantity <= MAX_QUANTITY
      if (!valid) throw new Error('bad item')
      const prev = byId.get(item.id) ?? 0
      byId.set(item.id, Math.min(MAX_QUANTITY, prev + item.quantity))
    }
    return [...byId].map(([id, quantity]) => ({ id, quantity }))
  } catch {
    resetCart()
    return []
  }
}

/** Сақтағышқа тек id мен саны жазылады. Баға мен сома каталогтан есептеледі. */
export function writeCart(items) {
  try {
    const safe = items.map(({ id, quantity }) => ({ id, quantity }))
    localStorage.setItem(CART_KEY, JSON.stringify(safe))
  } catch {
    // Сақтағыш қолжетімсіз не толып тұрса, себет жадта жұмысын жалғастырады.
  }
}

export function resetCart() {
  try {
    localStorage.removeItem(CART_KEY)
  } catch {
    // Еш әрекет жасамаймыз.
  }
}

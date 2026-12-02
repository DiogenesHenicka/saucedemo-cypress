/** "Sauce Labs Backpack" -> "sauce-labs-backpack" (padrão dos data-test do site). */
export const toSlug = (name) => name.toLowerCase().replace(/\s+/g, '-')

/** "$29.99" / "Item total: $29.99" -> 29.99 */
export const toMoney = (text) => Number(text.match(/\$(\d+(?:\.\d+)?)/)[1])

/** Converte uma coleção jQuery em lista de textos. */
export const texts = ($els) => Cypress._.map($els, (el) => el.innerText.trim())

/** Retorna uma cópia ordenada (texto ou número), sem alterar a original. */
export const sorted = (list, { reverse = false } = {}) => {
  const copy = [...list].sort((a, b) =>
    typeof a === 'number' ? a - b : a < b ? -1 : a > b ? 1 : 0,
  )
  return reverse ? copy.reverse() : copy
}

const formatter = new Intl.NumberFormat('ru-RU')

export const formatPrice = (value) => `${formatter.format(value)} ₸`

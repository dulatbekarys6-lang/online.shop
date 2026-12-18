export function validateCheckout({ name, phone, address }) {
  const errors = {}
  const phoneDigits = phone.replace(/\D/g, '')

  if (name.trim().length < 2) {
    errors.name = 'Атыңызды кемінде 2 таңбамен енгізіңіз.'
  }
  if (!/^\+?[0-9()\-\s]+$/.test(phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Телефон нөмірін 10–15 цифрмен енгізіңіз. Мысалы: +7 700 000 00 00.'
  }
  if (address.trim().length < 8) {
    errors.address = 'Жеткізу мекенжайын толығырақ жазыңыз (кемінде 8 таңба).'
  }
  return errors
}

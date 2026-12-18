import { useState } from 'react'
import { Link } from 'react-router-dom'

function detectBrowser(ua) {
  if (/Edg\//.test(ua)) return 'Microsoft Edge браузері'
  if (/Firefox\//.test(ua)) return 'Mozilla Firefox браузері'
  if (/Chrome\//.test(ua)) return 'Chromium браузері'
  if (/Safari\//.test(ua)) return 'Safari'
  return 'басқа браузер'
}

/** Браузер мәндерін тек оқиды. Сұрау жібермейді және деректерді сақтамайды. */
function collectSignals() {
  const nav = window.navigator
  return [
    { label: 'Браузер түрі', value: detectBrowser(nav.userAgent), why: 'Бетке браузермен үйлесімді мүмкіндіктерді таңдауға көмектеседі.' },
    { label: 'Платформа', value: nav.userAgentData?.platform || nav.platform || 'анықталмады', why: 'Сайт құрылғының не операциялық жүйенің түрін анықтай алады.' },
    { label: 'Интерфейс тілі', value: nav.language || 'белгісіз', why: 'Бет тілін таңдауға қолданылады.' },
    { label: 'Терезе өлшемі', value: `${window.innerWidth} × ${window.innerHeight} px`, why: 'Бейімделетін орналасу мен көрінетін аумақты есептеу үшін қажет.' },
    { label: 'Экран ажыратымдылығы', value: `${window.screen.width} × ${window.screen.height} px`, why: 'Құрылғыны сипаттайтын белгілердің бірі болуы мүмкін.' },
    { label: 'Уақыт белдеуі', value: Intl.DateTimeFormat().resolvedOptions().timeZone || 'белгісіз', why: 'Кейде пайдаланушының аймағын шамалауға көмектеседі.' },
    { label: 'Процессор ағындары', value: nav.hardwareConcurrency ? String(nav.hardwareConcurrency) : 'жасырылған', why: 'Құрылғыларда әртүрлі болады және белгілер жиынтығын дараландырады.' },
    { label: 'Сенсорлық экран', value: nav.maxTouchPoints > 0 ? `иә, түрту саны: ${nav.maxTouchPoints}` : 'жоқ', why: 'Телефонды не планшетті компьютерден ажыратуға көмектеседі.' },
    { label: 'Қараңғы режим', value: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'қосулы' : 'өшірулі', why: 'Жүйенің бұл параметрін веб-бет көре алады.' },
    { label: 'Cookie файлдары', value: nav.cookieEnabled ? 'рұқсат етілген' : 'бұғатталған', why: 'Сайт cookie файлдарын қолдана алатынын біледі.' },
  ]
}

export default function SecurityPage() {
  const [signals] = useState(collectSignals)

  return (
    <main className="page-shell security-page">
      <span className="eyebrow">АШЫҚТЫҚ · ҚОРҒАНЫС МОДУЛІ</span>
      <h1>
        Дүкен сіз туралы <em>нені біледі</em>
      </h1>
      <p className="lead">
        Веб-бет браузеріңіздің кейбір техникалық белгілерін көре алады. Қазір қандай мәлімет қолжетімді екенін қараңыз.
      </p>

      <div className="privacy-banner">
        <span>◉</span>
        <div>
          <b>Ештеңе жіберілмейді</b>
          <p>
            Төмендегі мәндер тек браузеріңізден оқылады. Олар сақталмайды және желі арқылы жіберілмейді. Өзіңіз тексеру
            үшін DevTools → Network бөлімін ашып, бетті жаңартыңыз: тек сайт файлдарының жүктелгенін көресіз.
          </p>
        </div>
      </div>

      <div className="signal-list">
        {signals.map((signal) => (
          <article className="signal" key={signal.label}>
            <div>
              <h2>{signal.label}</h2>
              <p>{signal.why}</p>
            </div>
            <code>{signal.value}</code>
          </article>
        ))}
      </div>

      <section className="limits">
        <span className="eyebrow">ДЕМО НҰСҚАНЫҢ ШЕКТЕУЛЕРІ</span>
        <h2>Бұл анонимдік емес</h2>
        <p>
          Бұл белгілер басқа деректермен біріктірілсе, браузерді тануға көмектесуі мүмкін. Бұл экран бірнеше белгіні ғана
          көрсетеді және цифрлық іздің бірегейлігін өлшемейді. Нақты трекерлер canvas, қаріптер мен аудио жүйесін де
          пайдаланып, сайттар арасындағы деректерді салыстыра алады — бұл демода көрсетілмеген. Жобада серверлік
          талдау да, трекерлер де жоқ.
        </p>
      </section>

      <Link to="/" className="back-link">
        ← Дүкенге қайту
      </Link>
    </main>
  )
}

export default function AboutPage() {
  return (
    <main className="page-shell about-page">
      <span className="eyebrow">БІЗДІҢ ҰСТАНЫМЫМЫЗ</span>
      <h1>
        Артық шу аз.
        <br />
        <em>Мағынасы мол.</em>
      </h1>
      <p className="lead">
        Lumera — үйге арналған бұйымдардың ойдан шығарылған бренді. Күнделікті өмірді жайлырақ ететін, ұзақ
        қолдануға арналған шағын топтаманы жинадық.
      </p>
      <div className="about-grid">
        <article>
          <span>01</span>
          <h2>Ойластырылған таңдау</h2>
          <p>Әр бұйым ыңғайлылығы, материалы және қарапайым әсемдігі үшін таңдалды.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Ашық мәлімет</h2>
          <p>Бұйымдар туралы әсіре уәде мен артық сөзсіз айтамыз.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Жайлы интерфейс</h2>
          <p>Бұл демода тапсырысыңыз браузерде қалады және ешқайда жіберілмейді.</p>
        </article>
      </div>
    </main>
  )
}

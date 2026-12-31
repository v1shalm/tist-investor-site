import { chapters, figures, hero, type Entry } from "@/content";
import Behaviour from "@/components/Behaviour";
import Silk from "@/components/Silk";

function Media({ entry }: { entry: Entry }) {
  const m = entry.media;
  return (
    <button
      type="button"
      className={`shot shot-${m.shape}`}
      data-full={m.src}
      data-video={m.video}
      aria-label={`Open larger: ${m.alt}`}
      style={{ aspectRatio: `${m.w} / ${m.h}` }}
    >
      {m.video ? (
        <video muted playsInline loop preload="none" poster={m.src} data-src={m.video} aria-hidden="true" />
      ) : (
        <img src={m.src} alt="" width={m.w} height={m.h} loading="lazy" decoding="async" />
      )}
    </button>
  );
}

function Card({ entry, z }: { entry: Entry; z: number }) {
  return (
    <article
      className={`card ink-${entry.ink} card-${entry.media.shape}`}
      style={{ background: entry.bg, zIndex: z }}
    >
      <span className="texture" aria-hidden="true" />
      <div className="card-copy">
        <h3>{entry.title}</h3>
        <p>{entry.body}</p>
      </div>
      <div className="card-stage">
        <div className="tilt">
          <Media entry={entry} />
        </div>
      </div>
      <span className="shade" aria-hidden="true" />
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Silk />
      <div className="grain" aria-hidden="true" />


      <header className="hero" data-palette="hero">
        <div className="hero-inner">
          <img className="hero-mark" src="/brand/word-white.svg" alt="TIST" width={64} height={25} />
          <h1 className="hero-title">
            {hero.title.map((l) => (
              <span key={l} className="line">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="hero-line">{hero.line}</p>
        </div>
      </header>

      {figures.length > 0 && (
        <section className="figures" aria-label="TIST in numbers">
          {figures.map((f) => (
            <div key={f.label} className="figure">
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </div>
          ))}
        </section>
      )}

      <nav className="switch" aria-label="Chapters">
        {chapters.map((c) => (
          <a key={c.id} href={`#${c.id}`} data-chapter={c.id}>
            {c.tab}
          </a>
        ))}
        <span className="switch-thumb" aria-hidden="true" />
      </nav>

      <main>
        {chapters.map((c) => (
          <section key={c.id} id={c.id} className="chapter" data-palette={c.palette} aria-labelledby={`${c.id}-t`}>
            <div className="opener">
              <h2 id={`${c.id}-t`} className="opener-title">
                {c.title.split(" ").map((w, i) => (
                  <span key={i} className="word">
                    <span>{w}</span>
                  </span>
                ))}
              </h2>
              <p className="opener-line">{c.intro}</p>
              {c.strip && (
              <div className="strip" aria-hidden="true">
                <div className="strip-track">
                  {[...c.strip, ...c.strip].map((m, i) => (
                    <img
                      key={i}
                      className={m.wide ? "strip-wide" : "strip-phone"}
                      src={m.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              </div>
              )}
            </div>
            <div className="deck">
              {c.entries.map((e, i) => (
                <Card key={e.id} entry={e} z={i + 1} />
              ))}
            </div>
            {c.also && (
              <div className="also">
                <h2 className="also-title">{c.also.title}</h2>
                <ul>
                  {c.also.items.map((it) => (
                    <li key={it.name} className="also-item">
                      <h3>{it.name}</h3>
                      <p>{it.line}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {c.groups.map((g) => (
              <div key={g.title} className="group">
                <div className="opener opener-small">
                  <h2 className="opener-title">
                    <span className="word">
                      <span>{g.title}</span>
                    </span>
                  </h2>
                </div>
                <div className="deck">
                  {g.entries.map((e, i) => (
                    <Card key={e.id} entry={e} z={i + 1} />
                  ))}
                </div>
              </div>
            ))}
          </section>
        ))}
      </main>

      <footer className="foot" data-palette="hero">
        <img src="/brand/word-white.svg" alt="TIST" width={96} height={37} />
        <a href="https://www.tistmedia.in" target="_blank" rel="noreferrer">
          tistmedia.in
        </a>
      </footer>

      <dialog className="viewer" aria-label="Larger view">
        <div className="viewer-stage" />
        <button type="button" className="viewer-close">
          Close
        </button>
      </dialog>

      <Behaviour />
    </>
  );
}

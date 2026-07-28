import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getArcanum, type DetailGroup, type Locale } from '../data/arcana';
import { homeContent } from '../data/homeContent';
import { calculateArcanum } from '../lib/arcanum';

const ui = {
  pt: {
    eyebrow: 'Arcanos Maiores',
    title1: 'Seu Arcano',
    title2: 'Pessoal',
    lead: 'Cada nome carrega uma vibração única. Pela Tabela de Bongo, revelamos o arcano que espelha seu caminho interior.',
    label: 'Nome completo de nascimento',
    placeholder: 'Digite seu nome completo…',
    cta: 'Revelar meu arcano',
    hint: 'Desconsidere Filho, Neto, Sobrinho ou Júnior.',
    quote: '“Conhece-te a ti mesmo e conhecerás o universo e os deuses.”',
    source: 'Templo de Delfos',
    invalid: 'Informe seu nome completo.',
    forbidden: 'Retire o termo',
    back: 'Nova consulta',
    personal: 'Contexto pessoal',
    profile: 'Perfil e características',
    care: 'Atenções e cuidados',
    arcano: 'Arcano',
    reading: 'Leitura pessoal para',
    disclaimer:
      'Esta leitura é um espelho simbólico, não uma sentença do destino.',
    method: 'O que é o Arcano Pessoal',
    methodText:
      'Cada letra recebe um valor da numerologia cabalística. A soma é reduzida até alcançar um número entre 1 e 22.'
  },
  en: {
    eyebrow: 'Major Arcana',
    title1: 'Your Personal',
    title2: 'Arcanum',
    lead: 'Every name carries a unique vibration. Through the Bongo Table, we reveal the arcanum that mirrors your inner path.',
    label: 'Full birth name',
    placeholder: 'Enter your full name…',
    cta: 'Reveal my arcanum',
    hint: 'Omit Son, Jr., Junior or Nephew.',
    quote: '“Know thyself and you will know the universe and the gods.”',
    source: 'Temple of Delphi',
    invalid: 'Please enter your full name.',
    forbidden: 'Please remove',
    back: 'New reading',
    personal: 'Personal context',
    profile: 'Profile and characteristics',
    care: 'Cautions and considerations',
    arcano: 'Arcanum',
    reading: 'Personal reading for',
    disclaimer: 'This reading is a symbolic mirror, not a sentence of destiny.',
    method: 'The table',
    methodText:
      'Each letter receives a value from cabalistic numerology. The sum is reduced until it reaches a number from 1 to 22.'
  }
};

const stars = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 61) % 100,
  size: 1 + (i % 3) * 0.5,
  delay: (i % 9) * 0.37
}));

function Ornament() {
  return (
    <div className="ornament">
      <span />
      <b>✦</b>
      <span />
    </div>
  );
}

function DetailGroups({ groups }: { groups: DetailGroup[] }) {
  return (
    <div className="panels">
      {groups.map((group) => (
        <Info
          key={group.label}
          title={group.label}
          symbol="◈"
          items={group.items}
        />
      ))}
    </div>
  );
}

export function ArcanumExperience({ initialId }: { initialId?: number }) {
  const navigate = useNavigate();
  const [locale, setLocale] = useState<Locale>('pt');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(initialId ?? 0);

  useEffect(() => {
    const saved = localStorage.getItem('arcana-locale') as Locale | null;
    if (saved) setLocale(saved);
  }, []);

  const t = ui[locale];
  const home = homeContent[locale];
  const card = useMemo(() => getArcanum(selectedId), [selectedId]);
  const c = card?.[locale];

  const switchLocale = (next: Locale) => {
    setLocale(next);
    localStorage.setItem('arcana-locale', next);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError(t.invalid);
      return;
    }
    const result = calculateArcanum(name);
    if (!result.ok) {
      setError(`${t.forbidden} “${result.forbiddenTerm}”.`);
      return;
    }
    sessionStorage.setItem('arcana-name', name.trim());
    setSelectedId(result.arcanum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (card && !name) setName(sessionStorage.getItem('arcana-name') || '');
  }, [card, name]);

  return (
    <main className="site-shell">
      <div className="stars" aria-hidden>
        {stars.map((s) => (
          <i
            key={s.id}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`
            }}
          />
        ))}
      </div>
      <div className="cosmos" aria-hidden>
        <span className="moon">☾</span>
        <span className="sun">☼</span>
      </div>
      <header className="topbar">
        <button
          className="brand"
          onClick={() => navigate('/')}
          aria-label="Home"
        >
          <span>✦</span> ARCANA
        </button>
        <div className="locale" aria-label="Language">
          <button
            className={locale === 'pt' ? 'active' : ''}
            onClick={() => switchLocale('pt')}
          >
            PT
          </button>
          <em>/</em>
          <button
            className={locale === 'en' ? 'active' : ''}
            onClick={() => switchLocale('en')}
          >
            EN
          </button>
        </div>
      </header>
      {!card ? (
        <section className="home">
          <div className="hero">
            <p className="eyebrow">✦ {t.eyebrow} ✦</p>
            <h1>
              {t.title1}
              <br />
              <span>{t.title2}</span>
            </h1>
            <Ornament />
            <p className="lead">{t.lead}</p>
            <form onSubmit={submit}>
              <label htmlFor="birth-name">{t.label}</label>
              <div className="field">
                <input
                  id="birth-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder={t.placeholder}
                  autoComplete="name"
                />
                <span>☾</span>
              </div>
              <p className="hint">{t.hint}</p>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button className="reveal" type="submit">
                <span>✦</span>
                {t.cta}
                <span>✦</span>
              </button>
            </form>
          </div>

          {/* ── CONTEÚDO COMPLETO SUBSTITUINDO A ANTIGA "TABELA" ── */}
          <div className="method">
            <h2>{home.whatTitle}</h2>
            {home.whatParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <h2>{home.howTitle}</h2>
            <p>{home.howIntro}</p>
            <ul>
              {home.howItems.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> — {item.text}
                </li>
              ))}
            </ul>
            <p>{home.howActionsIntro}</p>
            <ul>
              {home.howActions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>

          <footer className="quote">
            <Ornament />
            <p>{t.quote}</p>
            <small>— {t.source}</small>
          </footer>
        </section>
      ) : (
        <section className="result">
          <button
            className="back"
            onClick={() => {
              setSelectedId(0);
              setError('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            ← {t.back}
          </button>
          <div className="result-grid">
            <div className="card-stage">
              <div className="halo" />
              <div className="tarot-card">
                <div className="card-number">{card.number}</div>
                <div className="card-art">
                  <img
                    src={card.image}
                    alt={`${c!.name} — Rider–Waite–Smith Tarot`}
                  />
                  <small>{c!.name}</small>
                </div>
              </div>
              <p>
                {t.reading}
                <br />
                <strong>{name || '—'}</strong>
              </p>
            </div>
            <article className="reading">
              <p className="eyebrow">
                {t.arcano} {card.number}
              </p>
              <h1>{c!.name}</h1>
              <p className="keywords">“{c!.keywords}”</p>
              {c!.intro && <p className="intro">{c!.intro}</p>}
              <Ornament />
              <div className="context">
                <span>✦</span>
                <div>
                  <small>{t.personal}</small>
                  <p>{c!.context}</p>
                </div>
              </div>
              <SectionTitle>{t.profile}</SectionTitle>
              <DetailGroups groups={c!.profile} />
              <SectionTitle>{t.care}</SectionTitle>
              <DetailGroups groups={c!.cautions} />
            </article>
          </div>
          <footer className="result-foot">
            <Ornament />
            <p>{t.disclaimer}</p>
          </footer>
        </section>
      )}
    </main>
  );
}

function Info({
  title,
  symbol,
  items
}: {
  title: string;
  symbol: string;
  items: string[];
}) {
  return (
    <section className="info">
      <span>{symbol}</span>
      <div>
        <h3>{title}</h3>
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-title">
      <span />
      <h2>{children}</h2>
      <span />
    </div>
  );
}

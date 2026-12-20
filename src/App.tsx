import { useEffect, useRef, useState } from 'react'
import {
  company,
  services,
  properties,
  locations,
  showcase,
  heroImages,
} from './data/company'
import './App.css'

const navItems = [
  { href: '#services', label: '事業内容' },
  { href: '#properties', label: '物件情報' },
  { href: '#about', label: '会社概要' },
  { href: '#recruit', label: '採用・協業' },
  { href: '#contact', label: 'お問い合わせ' },
]

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// スクロールでふわっと表示
function Reveal({
  children,
  className = '',
  as: Tag = 'div',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
  delay?: number
}) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReduced()) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true)
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

// 上部のスクロール進捗バー
function ScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${p / 100})` }} />
    </div>
  )
}

// セクション見出し(英語オーバーライン + 番号)
function SectionHead({
  num,
  en,
  title,
}: {
  num: string
  en: string
  title: string
}) {
  return (
    <Reveal className="section-head">
      <p className="overline">
        <span className="overline-num">{num}</span>
        <span className="overline-line" />
        <span className="overline-en">{en}</span>
      </p>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  )
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const ids = ['#top', ...navItems.map((n) => n.href)]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.querySelector(id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#top" className="brand">
        <img className="brand-logo" src="/logo.png" alt="" aria-hidden="true" />
        <span className="brand-name">{company.nameShort}</span>
      </a>
      <nav className="site-nav" aria-label="メインメニュー">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={active === item.href ? 'is-active' : ''}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

// ヒーロー見出し:1文字ずつ登場
function HeroTitle({ text }: { text: string }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (prefersReduced()) {
      setMounted(true)
      return
    }
    const t = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(t)
  }, [])
  return (
    <h1 className={`hero-title ${mounted ? 'is-in' : ''}`}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          className="char"
          style={{ transitionDelay: `${300 + i * 55}ms` }}
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </h1>
  )
}

function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)

  // 写真のクロスフェード切り替え
  useEffect(() => {
    if (prefersReduced()) return
    const t = setInterval(
      () => setSlide((i) => (i + 1) % heroImages.length),
      6500,
    )
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (prefersReduced()) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        if (bgRef.current && y < window.innerHeight) {
          bgRef.current.style.transform = `translateY(${y * 0.28}px)`
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="top" className="hero">
      <div className="hero-bg" ref={bgRef} aria-hidden="true">
        {heroImages.map((src, i) => (
          <div
            key={src}
            className={`hero-slide ${i === slide ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="hero-shade" />
      </div>
      <div className="hero-sky" aria-hidden="true">
        <span className="polaris" />
        <span className="cityglow" />
      </div>
      <div className="hero-inner">
        <img className="hero-logo" src="/logo.png" alt="北星グループ ロゴ" />
        <p className="hero-en">{company.nameEn}</p>
        <HeroTitle text={company.tagline} />
        <p className="hero-lead">{company.description}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            お問い合わせ
          </a>
          <a className="btn btn-ghost" href="#services">
            事業内容を見る
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#story" aria-label="下へスクロール">
        <span />
      </a>
    </section>
  )
}

// 全画面ショーケース(NOT A HOTEL風の写真主役セクション)
function Showcase() {
  return (
    <section id="story" className="showcase" aria-label="私たちが目指す体験">
      {showcase.map((s) => (
        <ShowcasePanel key={s.en} {...s} />
      ))}
    </section>
  )
}

function ShowcasePanel({
  en,
  title,
  body,
  image,
}: {
  en: string
  title: string
  body: string
  image: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReduced()) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`showcase-panel ${shown ? 'is-shown' : ''}`}>
      <img className="showcase-img" src={image} alt="" loading="lazy" />
      <div className="showcase-shade" aria-hidden="true" />
      <div className="showcase-caption">
        <p className="showcase-en">{en}</p>
        <h2 className="showcase-title">{title}</h2>
        <p className="showcase-body">{body}</p>
      </div>
    </div>
  )
}

function ServiceIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    building:
      'M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M7 8h2M7 12h2M7 16h2M17 13h1M17 17h1M2 21h20',
    inn: 'M3 21V11l9-7 9 7v10M9 21v-6h6v6M3 21h18',
    handshake: 'M4 10l4-4 4 3 4-3 4 4v6l-4 4-4-3-4 3-4-4v-6M12 9v6',
    globe:
      'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c2.5 2.4 3.8 5.5 3.8 9s-1.3 6.6-3.8 9c-2.5-2.4-3.8-5.5-3.8-9S9.5 5.4 12 3',
  }
  return (
    <svg className="service-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={paths[name] ?? paths.building}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Services() {
  return (
    <section id="services" className="section">
      <SectionHead num="01" en="OUR BUSINESS" title="事業内容" />
      <div className="card-grid">
        {services.map((s, i) => (
          <Reveal
            as="article"
            key={s.title}
            className="card service-card"
            delay={i * 90}
          >
            <div className="card-photo">
              <img src={s.image} alt="" loading="lazy" />
              <ServiceIcon name={s.icon} />
              <span className="card-index">{`0${i + 1}`}</span>
            </div>
            <div className="card-body">
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <GlobalReach />
    </section>
  )
}

// 展開エリアの流れるストリップ
function GlobalReach() {
  const items = [...locations, ...locations]
  return (
    <Reveal className="reach">
      <p className="reach-caption">GLOBAL REACH</p>
      <div className="reach-track" aria-hidden="true">
        <div className="reach-move">
          {items.map((l, i) => (
            <span key={i} className="reach-item">
              <span className="reach-en">{l.en}</span>
              <span className="reach-ja">{l.ja}</span>
              <span className="reach-dot" />
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function Properties() {
  return (
    <section id="properties" className="section section-alt">
      <SectionHead num="02" en="PROPERTIES" title="物件情報" />
      <div className="card-grid">
        {properties.map((p, i) => (
          <Reveal
            as="article"
            key={p.name}
            className="card property-card"
            delay={i * 90}
          >
            <div className="card-photo">
              <img src={p.image} alt={p.name} loading="lazy" />
            </div>
            <div className="card-body">
              <p className="property-meta">{p.caption}</p>
              <h3>{p.name}</h3>
              <p>{p.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="section-note">
        掲載はイメージです。物件の詳細はお問い合わせフォームより個別にご案内しています。
      </p>
    </section>
  )
}

function About() {
  const rows: [string, React.ReactNode][] = [
    ['会社名', company.name],
    ['代表者', company.representative],
    ['所在地', company.address],
    ['設立', company.established],
    ['資本金', company.capital],
    ['事業内容', company.business.join(' / ')],
    ['メール', <a key="email" href={`mailto:${company.email}`}>{company.email}</a>],
  ]
  return (
    <section id="about" className="section">
      <SectionHead num="03" en="COMPANY" title="会社概要" />
      <Reveal className="about-table-wrap">
        <table className="about-table">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </section>
  )
}

function Recruit() {
  return (
    <section id="recruit" className="section section-alt">
      <SectionHead num="04" en="JOIN US" title="採用・協業のご案内" />
      <Reveal as="p" className="section-lead">
        北星グループでは、函館の不動産・宿泊事業を一緒に育てていく仲間や、
        地域の事業者・専門家とのパートナーシップを歓迎しています。
        まずはお気軽にお問い合わせください。
      </Reveal>
      <Reveal>
        <a className="btn btn-primary" href="#contact">
          相談してみる
        </a>
      </Reveal>
    </section>
  )
}

function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = form.get('name') as string
    const message = form.get('message') as string
    const subject = encodeURIComponent(`【HPお問い合わせ】${name}様より`)
    const body = encodeURIComponent(`お名前: ${name}\n\n${message}`)
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section">
      <SectionHead num="05" en="CONTACT" title="お問い合わせ" />
      <Reveal as="p" className="section-lead">
        賃貸・物件・採用・協業など、内容を問わずお気軽にご連絡ください。
      </Reveal>
      <Reveal>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            お名前
            <input name="name" type="text" required placeholder="山田 太郎" />
          </label>
          <label>
            お問い合わせ内容
            <textarea
              name="message"
              required
              rows={5}
              placeholder="お問い合わせ内容をご記入ください"
            />
          </label>
          <button type="submit" className="btn btn-primary">
            メールを作成する
          </button>
          <p className="form-note">
            送信ボタンを押すと、お使いのメールソフトが起動します。
          </p>
        </form>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a href="#top" className="brand footer-brand">
        <img className="brand-logo" src="/logo.png" alt="" aria-hidden="true" />
        <span className="brand-name">{company.nameShort}</span>
      </a>
      <p>
        © {new Date().getFullYear()} {company.nameShort}
      </p>
    </footer>
  )
}

function App() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Showcase />
        <Services />
        <Properties />
        <About />
        <Recruit />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

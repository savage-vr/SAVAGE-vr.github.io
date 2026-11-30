import { format, parseISO } from 'date-fns'
import Link from 'next/link'

import { EventCast } from '#/app/_components/EventCast'
import { Grid } from '#/app/_components/Grid'
import { SITE } from '#/app/_data/agent'
import { eventPath, events } from '#/app/_data/events.schema'
import { people } from '#/app/_data/people'

import { TeaserVideo } from './TeaserVideo'

import type { Metadata } from 'next'

import '#/app/_components/common/detail.css'
import './page.css'

const PATH = '/2nd-anniversary/'
const ANNIVERSARY_DATE = '2026-12-10'
const HASHTAG_URL = 'https://x.com/hashtag/SAVAGE_vr'

// Oldest first, for numbering and the first event
const sorted = [...events.events].sort((a, b) =>
  a.eventDate.localeCompare(b.eventDate)
)
const anniversary = (() => {
  const event = sorted.find(e => e.eventDate === ANNIVERSARY_DATE)
  if (!event) throw new Error(`No event on ${ANNIVERSARY_DATE} in events.json`)
  return event
})()
const first = sorted[0]
// The timeline lists the newest event first
const timeline = sorted
  .map((event, index) => ({ event, no: index + 1 }))
  .reverse()

const formatDate = (date: string) => format(parseISO(date), 'yyyy.MM.dd')
const formatDay = (date: string) => format(parseISO(date), 'yyyy.MM.dd (EEE)')

const title = `${anniversary.name} | SAVAGE`
const description = `${formatDay(anniversary.eventDate)} SAVAGE は 2 周年を迎えます。${sorted.length} 回のイベント、${people.length} 組の出演者、そして遊びに来てくれたすべての人へ。`
const image = {
  url: '/2nd-anniversary/og.jpg',
  width: 1200,
  height: 630,
  alt: anniversary.name,
}

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    url: PATH,
    siteName: 'SAVAGE',
    images: [image],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    site: '@vrcsavageinfo',
    images: [image],
  },
}

export default function SecondAnniversaryPage() {
  return (
    <main id="main-content" className="event-page aniv-page">
      <nav className="event-back mono-label">
        <Link href="/">← Top</Link>
      </nav>

      <header className="aniv-header">
        <p className="mono-label">2nd Anniversary — VRChat</p>
        <time className="aniv-date" dateTime={anniversary.eventDate}>
          {formatDay(anniversary.eventDate)}
        </time>
        <h1 className="event-name">{anniversary.name}</h1>
      </header>

      <section className="aniv-teaser" aria-label="ティザー映像">
        <TeaserVideo />
      </section>

      <section className="aniv-message">
        <p>
          {formatDate(first.eventDate)} の {first.name} から 2 年。
          <wbr />
          SAVAGE は 2 周年を迎えます。
        </p>
        <p>
          フロアに来てくれた皆さん、出演してくれた皆さん、
          <wbr />
          写真や言葉を残してくれた皆さんに、心から感謝します。
        </p>
      </section>

      <section className="aniv-lineup">
        <EventCast cast={anniversary.cast} headingLevel={2} />
        <div className="aniv-links">
          <Link className="aniv-link mono-label" href={eventPath(anniversary)}>
            Event Details →
          </Link>
          <a
            className="aniv-link mono-label"
            href={SITE.links.vrchatGroup}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
          >
            VRChat Group ↗
          </a>
          <a
            className="aniv-link mono-label"
            href={HASHTAG_URL}
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
          >
            #SAVAGE_vr ↗
          </a>
        </div>
      </section>

      <section aria-labelledby="aniv-archive">
        <h2 id="aniv-archive" className="mono-label aniv-section-title">
          {sorted.length} Events
        </h2>
        {/* role="list": Safari drops list semantics with list-style: none */}
        <ol className="aniv-timeline" role="list">
          {timeline.map(({ event, no }) => (
            <li
              key={event.eventDate}
              aria-current={event === anniversary ? 'true' : undefined}
            >
              <Link href={eventPath(event)}>
                <span className="aniv-timeline-no">
                  {String(no).padStart(2, '0')}
                </span>
                <time dateTime={event.eventDate}>
                  {formatDate(event.eventDate)}
                </time>
                <span className="aniv-timeline-name">{event.name}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <Grid />
    </main>
  )
}

# Changelog

## 1.2.0

Data corrected against upstream `pandas_market_calendars` as of December 2026,
including the 2025-01-09 day of mourning; NSE as a calendar of its own; an ES
module build that bundlers can tree-shake; a faster `validDays()`; and Luxon
as a peer dependency. **Yarn 1 and pnpm users without `auto-install-peers`
need `luxon` in their own dependencies; see Changed.**

### Changed

- **Luxon and `@types/luxon` are peer dependencies** (`>=2.0.0 <4`) rather
  than dependencies pinned to `^3.7`, so the app's own copy is used. An app
  on Luxon 2 had a second copy installed, whose `DateTime` would not type
  against its own. `@types/luxon` is optional. npm 7 and later install
  Luxon if it is missing; **with Yarn 1, or pnpm without
  `auto-install-peers`, add `luxon` to the app's dependencies.**
- The declarations name `DateTime` plainly rather than the
  `DateTime<true>` that newer Luxon types infer, so they compile against
  `@types/luxon` 2.

### Added

- **NSE** has its own closures, hours by era from 1996, the Diwali Muhurat
  sessions, and the 2021-02-24 telecom halt, where it had shared BSE's
  closures and today's hours. It differs from BSE on Diwali, which NSE
  keeps open for its evening session.

### Packaging

- An **ES module build** alongside the CommonJS one, with
  `sideEffects: false`, so bundlers drop the calendars an app does not use.
  An app that imports only `NYSE` bundles about 26 KB of this package rather
  than 199 KB; `getCalendar` still brings in every calendar. The supported
  import paths are unchanged.

### Performance

- `validDays()` works out each year's sessions once and keeps them. A repeat
  call for a year takes about 0.03 ms rather than 4 ms; the first call for a
  year is faster too. Output is unchanged. Adding or removing closures, or
  replacing the weekmask or rules, is picked up; editing a rule in place is
  not, as before for `HolidayCalendar`.

### Fixed

- **2025-01-09, the national day of mourning for Jimmy Carter**, was an
  ordinary session everywhere. NYSE, IEX, the CBOE markets, ICE, and CME
  trade dates, equity and bond now close; CME agriculture closes at 12:15
  and SIFMA US at 14:00. The CME Globex calendars keep a normal session, as
  upstream does.
- **IEX** missed the NYSE half-days it observes — every July 3 and
  Christmas Eve 13:00 close since 2014 — and the 2018 day of mourning for
  George H.W. Bush. It now derives from NYSE, as it does upstream.
- **SIFMA US** traded through every close recommended at short notice: the
  September 2001 closes and 14:00 sessions, the days of mourning for Reagan,
  Ford and George H.W. Bush, and Hurricane Sandy.
- **CME agriculture** traded through the days of mourning for George H.W.
  Bush and Jimmy Carter, rather than closing as this calendar had it.

- **CME Good Friday**: from 2023 CME trades a short session only when the
  jobs report falls on Good Friday, and closes otherwise. 2024 and 2025
  were closed, and were open here. CME equity and Globex equity, fixed
  income, FX and crypto.
- **CME equity** dropped its 15:15–15:30 pause on 2021-06-28; the break is
  now zero-length from then.
- **CME Globex** close times that changed from 2024: 13:45 on the Friday
  after Thanksgiving for energy, metals, FX and crypto; 12:45 on Christmas
  Eve for FX and crypto, and for energy and metals, which had no early close
  that day; and noon rather than 13:30 for energy and metals on a holiday
  that falls on, or is observed on, a Friday. Labor Day closed at noon for
  energy and metals in every year rather than only before 2022.
- **CME Globex grains** close for Juneteenth, and at 12:05 on the Friday
  after Thanksgiving and on Christmas Eve from 2015.
- **SIFMA US Good Friday** from 2021 follows SIFMA's rule: closed, and 14:00
  the day before, unless the jobs report falls on it, when it closes at
  12:00. Through 2020 the listed exceptions are honoured.
- **TASE** moved to a Monday-to-Friday week on 2026-01-05, with Friday
  sessions closing at 13:34; the calendar still traded Sundays. Its closures
  now run to 2027, two election days are added, and three wrong dates
  (Shushan Purim twice, and the postponed 2023 municipal elections) removed.
- **HKEX** closes at noon on the eves of Christmas, the New Year and the
  Lunar New Year; keeps its pre-2012 hours; and adds the 2020, 2021 and 2024
  typhoon closures and the extra Easter days of 2021 and 2026.
- **ASX** no longer moves a weekend eve's early close to the Friday from
  2022, and adds closures in 1999, 2010 and 2011.
- **SSE** has the published 2027 arrangement; the guessed rules now begin in 2028.
- **BSE and NSE** add four closures, including the 2024 Ram Mandir ceremony
  and the Maharashtra elections, and drop one that was a session.
- **B3** closes for the 2014 World Cup opener.
- **EUREX bonds** opened at 08:00 until 2018-12-10.

`NYSE#name` is now typed `string` rather than the literal `'NYSE'`, so that
IEX can extend it.

## 1.1.1

Package metadata only; the library is unchanged from 1.1.0.

- Keywords that match what people search for — trading hours, market
  holidays, early closes, trading days, backtesting, the exchanges covered
  outside the US, and the Python package this ports — in place of generic
  terms that indexed the package alongside calendar widgets
- An `author`, which the npm page had been showing blank

## 1.1.0

The first release with a working library. Version 1.0.0 was a placeholder that
exported a single `add(a, b)` function.

A JavaScript port of
[`pandas_market_calendars`](https://github.com/rsheftel/pandas_market_calendars)
by Ryan Sheftel, carrying over its exchange calendars and its behaviour.

### Exchanges

Thirty-six calendars answering to 152 names, each checked against the
exchange's published holiday list:

- **Americas** — NYSE, IEX, CBOE (futures and both options markets), CME
  (equity, bond, agriculture, trade dates), CME Globex (equities, fixed
  income, FX, energy and metals, crypto, livestock, grains), ICE, SIFMA US,
  TSX, B3
- **Europe, Middle East and Africa** — LSE, EUREX (and its pre/post and fixed
  income variants), SIX, OSE, SIFMA UK, TASE
- **Asia Pacific** — JPX, HKEX, SSE, ASX, BSE, NSE, SIFMA JP
- **Other** — FOREX

### Sessions and schedules

- `schedule()` with per-day market times, a timezone, a choice of columns, and
  control over how special times apply
- Market times that change over an exchange's history, that sit off the
  session date, or that have been discontinued
- Lunch breaks, pre and post sessions, special opens and closes on any column
- Trading halts
- A weekmask that changes over time, for the Saturdays NYSE traded until 1952
  and the Sunday-to-Thursday week TASE keeps
- `openAtTime`, `isOpenNow`, `earlyCloses`, `lateOpens`, `isDifferent`,
  `openTime`/`closeTime`/`breakStart`/`breakEnd` and their `...On(date)` forms

### Bar timestamps

- `dateRange()` — interpolates a schedule at any frequency below a day, across
  RTH, ETH, pre, post, break and the gaps between sessions, with `closed`,
  `forceClose`, `mergeAdjacent`, `start`, `end` and `periods`
- `dateRangeHTF()` — one trading day per week, month, quarter or year, with
  anchors for fiscal periods
- `markSession()`, `mergeSchedules()`, `convertFreq()`
- Warnings for missing, disappearing and overlapping sessions, and for a
  schedule too short for what was asked; filterable by class

### Differences from the Python package

Some things are reachable under a different shape:

- `calendar_names()` and `factory()` are `calendarNames()` and `getCalendar()`,
  exported from the package rather than as statics on the calendar.
- `special_opens` and `special_closes` are one `specialTimes` map keyed by the
  market time they override, so any column can have them, not only the open
  and the close.
- `date_range_htf()` is `dateRangeHTF()`, a function taking trading days, to
  match how `dateRange()` takes a schedule.
- `interruptions_df` is the `interruptions` option on `schedule()`.
- `mirror.py` is not ported: it wraps the `exchange_calendars` Python package
  at runtime and has no JavaScript equivalent.

Not ported: `is_custom`/`has_custom`, `sources`, `clean_dates`, `days_at_time`,
`get_offset`, `get_special_times`, `special_dates`.

### Known gaps

- CME Globex FX special closes stop at 2022, as they do upstream, which marks
  the years after that as unknown.

## 1.0.0

Placeholder release.

import { DateTime } from 'luxon'
import {
  MarketCalendar,
  MarketTimeKey,
  TimeOfDay,
} from '../core/MarketCalendar.js'
import { HolidayCalendar } from '../core/HolidayCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import * as us from '../holidays/us.js'
import * as cme from '../holidays/cme.js'

/** CME shortened its equity session between these two dates. */
const LEGACY_HOURS_START = '2005-09-12'
const MODERN_HOURS_START = '2012-11-19'
/** The first trade date without the 15:15-15:30 equity pause. */
const MARKET_PAUSE_END = '2021-06-28'

/** The holidays that close CME outright, shared by its products. */
const CLOSED_ALL_DAY = [us.USNewYearsDay, us.Christmas]

/** The half-days every CME product observes at 12:00. */
const NOON_CLOSE_RULES = [
  us.USMartinLutherKingJrAfter1998,
  us.USPresidentsDay,
  us.USMemorialDay,
  us.USLaborDay,
  us.USIndependenceDay,
  us.USThanksgivingDay,
]

/**
 * CME trade dates.
 *
 * Not a trading session but the set of business days CME settles against,
 * used to decide contract expiries. The markets are open on other days too,
 * so its hours are nominal — fixed to the overnight session the other CME
 * calendars keep.
 */
export class CMETradeDate extends MarketCalendar {
  static override aliases = ['CME_TradeDate']

  readonly name = 'CME_TradeDate'
  readonly tz = 'America/Chicago'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [17, 0, -1] }]],
    ['market_close', [{ from: null, value: [16, 0] }]],
  ])

  override regularHolidays = new HolidayCalendar([
    us.USNewYearsDay,
    us.USMartinLutherKingJrAfter1998,
    us.USPresidentsDay,
    us.GoodFriday,
    us.USMemorialDay,
    us.USLaborDay,
    us.USJuneteenthAfter2022,
    us.USIndependenceDay,
    us.USThanksgivingDay,
    us.Christmas,
  ])

  override adhocHolidays: DateTime[] = [...us.USNationalDaysofMourning]
}

/**
 * CME equity index futures.
 *
 * The session opens the evening before its trade date and runs through the
 * following afternoon, with a short break either side of the settlement.
 * Both the open and the break moved twice: at the 2005 move to Globex and
 * again when the hours changed in 2012. The pause ended on 2021-06-28, and
 * from then the break is zero-length at 15:15.
 */
export class CMEEquity extends MarketCalendar {
  static override aliases = ['CME_Equity', 'CBOT_Equity']

  readonly name = 'CME_Equity'
  readonly tz = 'America/Chicago'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    [
      'market_open',
      [
        { from: null, value: [17, 0, -1] },
        { from: LEGACY_HOURS_START, value: [15, 30, -1] },
        { from: MODERN_HOURS_START, value: [17, 0, -1] },
      ],
    ],
    ['break_start', [{ from: null, value: [15, 15] }]],
    [
      'break_end',
      [
        { from: null, value: [15, 30] },
        { from: LEGACY_HOURS_START, value: [15, 15] },
        { from: MODERN_HOURS_START, value: [15, 30] },
        // No pause from here: a zero-length break keeps the columns.
        { from: MARKET_PAUSE_END, value: [15, 15] },
      ],
    ],
    [
      'market_close',
      [
        { from: null, value: [16, 0] },
        { from: LEGACY_HOURS_START, value: [15, 15] },
        { from: MODERN_HOURS_START, value: [16, 0] },
      ],
    ],
  ])

  override regularHolidays = new HolidayCalendar([
    ...CLOSED_ALL_DAY,
    cme.GoodFridayBefore2021NotEarlyClose,
    cme.GoodFriday2022,
    cme.GoodFridayAfter2022NoJobsReport,
  ])

  override adhocHolidays: DateTime[] = [...us.USNationalDaysofMourning]

  override specialTimes: Partial<
    Record<MarketTimeKey, { time: TimeOfDay; calendar?: HolidayCalendar }[]>
  > = {
    market_close: [
      {
        time: [8, 15],
        calendar: new HolidayCalendar([
          ...cme.GoodFridayEarlyCloseYears,
          cme.GoodFridayAfter2022JobsReport,
        ]),
      },
      {
        time: [12, 0],
        calendar: new HolidayCalendar([
          ...NOON_CLOSE_RULES,
          us.USJuneteenthAfter2022,
          cme.USIndependenceDayBefore2022PreviousDay,
          us.USBlackFridayInOrAfter1993,
          us.ChristmasEveBefore1993,
          us.ChristmasEveInOrAfter1993,
        ]),
      },
    ],
  }
}

/**
 * CME agricultural futures.
 *
 * Grain and oilseed products run overnight from seven the evening before and
 * break in the morning, unlike the other CME calendars. They close outright
 * for the holidays the financial products only shorten.
 */
export class CMEAgriculture extends MarketCalendar {
  static override aliases = [
    'CME_Agriculture',
    'CBOT_Agriculture',
    'COMEX_Agriculture',
    'NYMEX_Agriculture',
  ]

  readonly name = 'CME_Agriculture'
  readonly tz = 'America/Chicago'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [19, 0, -1] }]],
    ['break_start', [{ from: null, value: [7, 45] }]],
    ['break_end', [{ from: null, value: [8, 30] }]],
    ['market_close', [{ from: null, value: [13, 20] }]],
  ])

  override regularHolidays = new HolidayCalendar([
    us.USNewYearsDay,
    us.USMartinLutherKingJrAfter1998,
    us.USPresidentsDay,
    us.GoodFriday,
    us.USMemorialDay,
    us.USJuneteenthAfter2022,
    us.USIndependenceDay,
    us.USLaborDay,
    us.USThanksgivingDay,
    us.Christmas,
  ])

  /**
   * The agricultural markets traded through the days of mourning for George
   * H.W. Bush and Jimmy Carter, closing early for the second.
   */
  private static readonly TRADED_THROUGH_MOURNING = ['2018-12-05', '2025-01-09']

  override adhocHolidays: DateTime[] = us.USNationalDaysofMourning.filter(
    (d) => !CMEAgriculture.TRADED_THROUGH_MOURNING.includes(d.toISODate()!),
  )

  override specialTimes: Partial<
    Record<
      MarketTimeKey,
      { time: TimeOfDay; calendar?: HolidayCalendar; adhocDates?: DateTime[] }[]
    >
  > = {
    market_close: [
      {
        time: [12, 0],
        calendar: new HolidayCalendar([
          us.USBlackFridayInOrAfter1993,
          us.ChristmasEveBefore1993,
          us.ChristmasEveInOrAfter1993,
        ]),
      },
      {
        time: [12, 15],
        adhocDates: [DateTime.fromISO('2025-01-09', { zone: 'utc' })],
      },
    ],
  }
}

/**
 * CME interest rate and bond futures.
 *
 * Accurate for the electronic session from roughly 2010. Good Friday is
 * listed year by year: the bond markets closed for some and traded a morning
 * session on others.
 */
export class CMEBond extends MarketCalendar {
  static override aliases = [
    'CME_Bond',
    'CBOT_Bond',
    'CME_Rate',
    'CBOT_Rate',
    'CME_InterestRate',
    'CBOT_InterestRate',
  ]

  readonly name = 'CME_Bond'
  readonly tz = 'America/Chicago'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [17, 0, -1] }]],
    ['market_close', [{ from: null, value: [16, 0] }]],
  ])

  override regularHolidays = new HolidayCalendar(CLOSED_ALL_DAY)

  override adhocHolidays: DateTime[] = [
    ...us.USNationalDaysofMourning,
    ...cme.BondsGoodFridayClosed,
  ]

  override specialTimes: Partial<
    Record<
      MarketTimeKey,
      { time: TimeOfDay; calendar?: HolidayCalendar; adhocDates?: DateTime[] }[]
    >
  > = {
    market_close: [
      { time: [10, 0], adhocDates: cme.BondsGoodFridayOpen },
      { time: [12, 0], calendar: new HolidayCalendar(NOON_CLOSE_RULES) },
      {
        time: [12, 15],
        calendar: new HolidayCalendar([
          us.USBlackFridayInOrAfter1993,
          us.ChristmasEveBefore1993,
          us.ChristmasEveInOrAfter1993,
        ]),
      },
    ],
  }
}

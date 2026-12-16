import { DateTime } from 'luxon'
import { MarketCalendar, TimeOfDay } from '../core/MarketCalendar.js'
import { Holiday } from '../core/Holiday.js'
import { HolidayCalendar } from '../core/HolidayCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import { Weekday } from '../utils/constants.js'
import { TASEClosedDay } from '../holidays/il.js'

/** The first session of the Monday-to-Friday week. */
const MONDAY_TO_FRIDAY = '2026-01-05'

/** Every Friday from the start of the Monday-to-Friday week. */
const FRIDAYS = new HolidayCalendar(
  Array.from(
    { length: 12 },
    (_, i) =>
      new Holiday({
        name: 'Friday',
        month: i + 1,
        day: Array.from({ length: 31 }, (_, d) => d + 1),
        // Skips the days a month does not have, such as 30 February.
        observance: (dt) => (dt.isValid ? dt : null),
        daysOfWeek: [Weekday.FRIDAY],
        startDate: DateTime.fromISO(MONDAY_TO_FRIDAY, { zone: 'utc' }),
      }),
  ),
)

/**
 * Tel Aviv Stock Exchange.
 *
 * Its week ran Sunday to Thursday until 2026-01-04 and has run Monday to
 * Friday since 2026-01-05, with Friday sessions closing at 13:34, ahead of
 * Shabbat. Its holidays follow a lunar calendar that cannot be stated as
 * rules against Gregorian dates, so they are listed rather than derived. The
 * list runs to the end of 2027.
 */
export class TASE extends MarketCalendar {
  static override aliases = ['TASE', 'XTAE']

  readonly name = 'TASE'
  override get fullName(): string {
    return 'Tel Aviv Stock Exchange'
  }
  readonly tz = 'Asia/Jerusalem'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [10, 0] }]],
    ['market_close', [{ from: null, value: [15, 59] }]],
  ])

  override weekmask = [
    {
      from: null,
      value: [
        Weekday.SUNDAY,
        Weekday.MONDAY,
        Weekday.TUESDAY,
        Weekday.WEDNESDAY,
        Weekday.THURSDAY,
      ],
    },
    {
      from: MONDAY_TO_FRIDAY,
      value: [
        Weekday.MONDAY,
        Weekday.TUESDAY,
        Weekday.WEDNESDAY,
        Weekday.THURSDAY,
        Weekday.FRIDAY,
      ],
    },
  ]

  override adhocHolidays: DateTime[] = TASEClosedDay

  override specialTimes = {
    market_close: [{ time: [13, 34] as TimeOfDay, calendar: FRIDAYS }],
  }
}

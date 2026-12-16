import { DateTime } from 'luxon'
import {
  DateLike,
  MarketTimeKey,
  SpecialTime,
  TimeOfDay,
} from '../core/MarketCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Weekday } from '../utils/constants.js'
import { Dated } from '../utils/dated.js'
import { NYSE } from './NYSE.js'

/** IEX began trading on this date; nothing before it is a session. */
const FIRST_SESSION = '2013-08-25'

/**
 * Investors Exchange.
 *
 * The holidays are the NYSE's, so this inherits them, along with the days of
 * mourning and the 13:00 half-days, as the reference implementation does.
 * Only the modern rules matter: IEX opened in 2013. Its pre-market starts at
 * 08:00 and its post-market ends at 17:00, both shorter than the NYSE's, and
 * it has never opened late.
 */
export class IEX extends NYSE {
  static override aliases = ['IEX', 'Investors_Exchange']

  override readonly name = 'IEX'
  override get fullName(): string {
    return "Investor's Exchange"
  }

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay>[]>([
    ['pre', [{ from: '2013-03-25', value: [8, 0] }]],
    ['market_open', [{ from: null, value: [9, 30] }]],
    ['market_close', [{ from: null, value: [16, 0] }]],
    ['post', [{ from: null, value: [17, 0] }]],
  ])

  override weekmask: Dated<Weekday[]>[] = [
    {
      from: null,
      value: [
        Weekday.MONDAY,
        Weekday.TUESDAY,
        Weekday.WEDNESDAY,
        Weekday.THURSDAY,
        Weekday.FRIDAY,
      ],
    },
  ]

  override specialTimes: Partial<Record<MarketTimeKey, SpecialTime[]>> = {
    ...this.specialTimes,
    market_open: [],
  }

  /**
   * Trading days, never earlier than the exchange's first session.
   *
   * @param start Start date (inclusive)
   * @param end End date (inclusive)
   * @returns Session dates from the later of `start` and the opening date
   */
  override validDays(start: DateLike, end: DateLike): DateTime[] {
    const opened = DateTime.fromISO(FIRST_SESSION, { zone: this.tz })
    const from =
      typeof start === 'string'
        ? DateTime.fromISO(start, { zone: this.tz })
        : start
    return super.validDays(from > opened ? from : opened, end)
  }
}

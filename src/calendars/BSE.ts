import { DateTime } from 'luxon'
import { MarketCalendar, TimeOfDay } from '../core/MarketCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import { BSEClosedDay } from '../holidays/in.js'

const indianHours = () =>
  new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [9, 15] }]],
    ['market_close', [{ from: null, value: [15, 30] }]],
  ])

/**
 * Bombay Stock Exchange.
 *
 * India's holidays follow several calendars at once, so they are listed
 * rather than derived. The National Stock Exchange keeps its own list and
 * hours, in `NSE`.
 */
export class BSE extends MarketCalendar {
  static override aliases = ['BSE', 'XBOM']

  readonly name = 'BSE'
  override get fullName(): string {
    return 'Bombay Stock Exchange'
  }
  readonly tz = 'Asia/Kolkata'

  override regularMarketTimes = indianHours()
  override adhocHolidays: DateTime[] = BSEClosedDay
}

export { NSE } from './NSE.js'

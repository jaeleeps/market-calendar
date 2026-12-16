import { DateTime } from 'luxon'
import { MarketCalendar, TimeOfDay } from '../core/MarketCalendar.js'
import { HolidayCalendar } from '../core/HolidayCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import { GoodFriday } from '../holidays/us.js'
import { EasterMonday } from '../holidays/uk.js'
import * as oz from '../holidays/oz.js'

/**
 * Australian Securities Exchange.
 *
 * Boxing Day follows Christmas onto the next free weekday, so a Christmas
 * that lands on a Saturday pushes the pair to the Monday and Tuesday.
 */
export class ASX extends MarketCalendar {
  static override aliases = ['ASX', 'XASX']

  readonly name = 'ASX'
  override get fullName(): string {
    return 'Australian Securities Exchange'
  }
  readonly tz = 'Australia/Sydney'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    ['market_open', [{ from: null, value: [10, 0] }]],
    ['market_close', [{ from: null, value: [16, 10] }]],
  ])

  override regularHolidays = new HolidayCalendar([
    oz.OZNewYearsDay,
    oz.AustraliaDay,
    GoodFriday,
    EasterMonday,
    oz.AnzacDay,
    oz.QueensBirthday,
    oz.OZChristmas,
    oz.OZBoxingDay,
  ])

  override adhocHolidays: DateTime[] = [...oz.OZUniqueCloses]

  override specialTimes = {
    market_close: [
      {
        time: [14, 10] as TimeOfDay,
        calendar: new HolidayCalendar([
          oz.OZChristmasEveBefore2022,
          oz.OZChristmasEveFrom2022,
          oz.OZNewYearsEveBefore2022,
          oz.OZNewYearsEveFrom2022,
        ]),
      },
    ],
  }
}

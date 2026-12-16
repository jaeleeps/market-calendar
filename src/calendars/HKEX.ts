import { DateTime } from 'luxon'
import { MarketCalendar, TimeOfDay } from '../core/MarketCalendar.js'
import { HolidayCalendar } from '../core/HolidayCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import * as hk from '../holidays/hk.js'
import { GoodFriday } from '../holidays/us.js'
import { EasterMonday } from '../holidays/uk.js'

/**
 * Hong Kong Exchanges and Clearing.
 *
 * Breaks for lunch between noon and one. Until March 2011 it opened at 10:00
 * and broke from 12:30 to 14:30; the lunch break then shortened in two steps,
 * to 13:30 and in March 2012 to 13:00. Most of its holidays follow the
 * lunar calendar, and the Spring and Mid-Autumn festivals are each stated
 * three times over: the rules changed in 1983 and again in 2010.
 *
 * The eves of Christmas, the New Year and the Lunar New Year are half-days,
 * closing at noon with no afternoon session.
 */
export class HKEX extends MarketCalendar {
  static override aliases = ['HKEX', 'XHKG']

  readonly name = 'HKEX'
  override get fullName(): string {
    return 'Hong Kong Stock Exchange'
  }
  readonly tz = 'Asia/Hong_Kong'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    [
      'market_open',
      [
        { from: null, value: [10, 0] },
        { from: '2011-03-07', value: [9, 30] },
      ],
    ],
    [
      'break_start',
      [
        { from: null, value: [12, 30] },
        { from: '2011-03-07', value: [12, 0] },
      ],
    ],
    [
      'break_end',
      [
        { from: null, value: [14, 30] },
        { from: '2011-03-07', value: [13, 30] },
        { from: '2012-03-05', value: [13, 0] },
      ],
    ],
    ['market_close', [{ from: null, value: [16, 0] }]],
  ])

  override regularHolidays = new HolidayCalendar([
    hk.HKNewYearsDay,
    hk.SpringFestivalDayBefore1983,
    hk.SpringFestivalDay2Before1983,
    hk.SpringFestivalDay3Before1983,
    hk.SpringFestivalDayBefore2010,
    hk.SpringFestivalDay2Before2010,
    hk.SpringFestivalDay3Before2010,
    hk.SpringFestivalDay,
    hk.SpringFestivalDay2,
    hk.SpringFestivalDay3,
    GoodFriday,
    EasterMonday,
    hk.TombSweepingDay,
    hk.LabourDay,
    hk.BuddhaShakyamuniDay,
    hk.DragonBoatFestivalDay,
    hk.HKRegionEstablishmentDay,
    hk.MidAutumnFestivalDayBefore1983,
    hk.MidAutumnFestivalDayBefore2010,
    hk.MidAutumnFestivalDay,
    hk.DoubleNinthFestivalDay,
    hk.NationalDay,
    hk.Christmas,
    hk.BoxingDay,
    hk.QueenBirthday,
    hk.QueenBirthday2,
    hk.CommemoratingAlliedVictory,
    hk.IDontKnow,
  ])

  override adhocHolidays: DateTime[] = hk.HKClosedDay

  override specialTimes = {
    market_close: [
      {
        time: [12, 0] as TimeOfDay,
        calendar: new HolidayCalendar([
          hk.ChristmasEve,
          hk.NewYearsEve,
          hk.LunarNewYearsEve,
        ]),
      },
    ],
  }
}

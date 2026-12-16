import { DateTime } from 'luxon'
import { Holiday } from '../core/Holiday.js'
import {
  easterOffset,
  nearestWorkday,
  plusDays,
  plusOneDay,
  previousWorkday,
  sundayToMonday,
  weekdayOffset,
  weekendToMonday,
} from '../utils/rules.js'
import { Weekday } from '../utils/constants.js'

/**
 * Holidays of the SIFMA bond market recommendations.
 *
 * SIFMA publishes a schedule for each of its three regions, and each mixes
 * holidays from more than one country: the UK desk keeps US Memorial Day and
 * the Japanese desk keeps both. Ported from the reference implementation's
 * `holidays/sifma.py`.
 */

/** Read a list of ISO dates as UTC dates. */
const dates = (iso: string[]): DateTime[] =>
  iso.map((d) => DateTime.fromISO(d, { zone: 'utc' }))

/** UKSpringBankAdHoc. */
export const UKSpringBankAdHoc: DateTime[] = dates(['2022-06-02'])

/** UKPlatinumJubilee2022. */
export const UKPlatinumJubilee2022: DateTime[] = dates(['2022-06-03'])

export const USNewYearsDay = new Holiday({
  name: 'New Years Day US',
  month: 1,
  day: 1,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: sundayToMonday,
})

export const USNewYearsEve2pmEarlyClose = new Holiday({
  name: 'New Years Eve US',
  month: 1,
  day: 1,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: previousWorkday,
})

export const MartinLutherKingJr = new Holiday({
  name: 'Dr. Martin Luther King Jr. Day',
  month: 1,
  day: 1,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

export const USPresidentsDay = new Holiday({
  name: 'Presidents Day',
  month: 2,
  day: 1,
  startDate: DateTime.utc(1971, 1, 1),
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

/**
 * The exceptions to the rules through 2020: Good Fridays that closed early
 * rather than outright, and Thursdays before Good Friday that traded a full
 * day. From SIFMA's 1996-2019 holiday recommendations and its March 2015
 * press release.
 */
export const GoodFriday12pmEarlyCloseAdhoc: DateTime[] = dates([
  '1999-04-02',
  '2010-04-02',
  '2012-04-06',
  '2015-04-03',
])
export const GoodFriday11amEarlyCloseAdhoc: DateTime[] = dates(['2007-04-06'])
export const DayBeforeGoodFridayNoEarlyCloseAdhoc: DateTime[] = dates([
  '1996-04-04',
  '2007-04-05',
  '2010-04-01',
  '2012-04-05',
  '2015-04-02',
])

/** Whether the US jobs report, out on the first Friday, falls on this date. */
const isFirstFriday = (dt: DateTime): boolean =>
  dt.weekday === Weekday.FRIDAY && dt.day <= 7

/** A rule's observance, declining the dates `skip` picks out. */
const unless =
  (observance: (dt: DateTime) => DateTime, skip: (dt: DateTime) => boolean) =>
  (dt: DateTime): DateTime | null => {
    const observed = observance(dt)
    return skip(observed) ? null : observed
  }

const listed = (list: DateTime[]) => (dt: DateTime) =>
  list.some((d) => d.toISODate() === dt.toISODate())

/** Good Friday through 2020, a full close apart from the listed exceptions. */
export const GoodFridayClosedThru2020 = new Holiday({
  name: 'Good Friday Thru 2020',
  month: 1,
  day: 1,
  endDate: DateTime.utc(2020, 12, 31),
  observance: unless(
    easterOffset(-2),
    listed([
      ...GoodFriday12pmEarlyCloseAdhoc,
      ...GoodFriday11amEarlyCloseAdhoc,
    ]),
  ),
})

/** The Thursday before Good Friday through 2020, a 14:00 close mostly. */
export const DayBeforeGoodFriday2pmThru2020 = new Holiday({
  name: 'Day Before Good Friday Thru 2020',
  month: 1,
  day: 1,
  endDate: DateTime.utc(2020, 12, 31),
  observance: unless(
    easterOffset(-3),
    listed(DayBeforeGoodFridayNoEarlyCloseAdhoc),
  ),
})

/**
 * From 2021 SIFMA recommends a full close on Good Friday unless the jobs
 * report falls on it, in which case it closes at 12:00 and the day before
 * trades in full. Otherwise the day before closes at 14:00.
 */
export const GoodFridayClosedPost2020 = new Holiday({
  name: 'Good Friday from 2021, without a jobs report',
  month: 1,
  day: 1,
  startDate: DateTime.utc(2021, 1, 1),
  observance: unless(easterOffset(-2), isFirstFriday),
})

export const GoodFriday12pmPost2020 = new Holiday({
  name: 'Good Friday from 2021, with a jobs report',
  month: 1,
  day: 1,
  startDate: DateTime.utc(2021, 1, 1),
  observance: unless(easterOffset(-2), (dt) => !isFirstFriday(dt)),
})

export const DayBeforeGoodFriday2pmPost2020 = new Holiday({
  name: 'Day Before Good Friday from 2021, without a jobs report',
  month: 1,
  day: 1,
  startDate: DateTime.utc(2021, 1, 1),
  observance: unless(easterOffset(-3), (dt) =>
    isFirstFriday(dt.plus({ days: 1 })),
  ),
})

export const USMemorialDay = new Holiday({
  name: 'Memorial Day',
  month: 5,
  day: 25,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const DayBeforeUSMemorialDay2pmEarlyClose = new Holiday({
  name: 'Day Before Memorial Day',
  month: 5,
  day: 25,
  offset: [weekdayOffset(Weekday.MONDAY, 1), plusDays(-3)],
})

export const USJuneteenthAfter2022 = new Holiday({
  name: 'Juneteenth Starting at 2022',
  month: 6,
  day: 19,
  startDate: DateTime.utc(2022, 6, 19),
  observance: nearestWorkday,
})

export const USIndependenceDay = new Holiday({
  name: 'July 4th',
  month: 7,
  day: 4,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: nearestWorkday,
})

export const DayBeforeUSIndependenceDay2pmEarlyClose = new Holiday({
  name: 'Day Before Independence Day',
  month: 7,
  day: 4,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: previousWorkday,
})

export const ThursdayBeforeUSIndependenceDay2pmEarlyClose = new Holiday({
  name: 'Thursday Before Independence Day',
  month: 7,
  day: 2,
  daysOfWeek: [Weekday.THURSDAY],
})

export const USLaborDay = new Holiday({
  name: 'Labor Day',
  month: 9,
  day: 1,
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USColumbusDay = new Holiday({
  name: 'Columbus Day',
  month: 10,
  day: 1,
  offset: weekdayOffset(Weekday.MONDAY, 2),
})

export const USVeteransDay = new Holiday({
  name: 'Veterans Day',
  month: 11,
  day: 11,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: sundayToMonday,
})

export const USThanksgivingDay = new Holiday({
  name: 'Thanksgiving',
  month: 11,
  day: 1,
  offset: weekdayOffset(Weekday.THURSDAY, 4),
})

export const DayAfterThanksgiving2pmEarlyClose = new Holiday({
  name: 'Black Friday',
  month: 11,
  day: 1,
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const Christmas = new Holiday({
  name: 'Christmas',
  month: 12,
  day: 25,
  observance: nearestWorkday,
})

export const ChristmasEve2pmEarlyClose = new Holiday({
  name: 'Christmas Eve',
  month: 12,
  day: 25,
  observance: previousWorkday,
})

export const ChristmasEveThursday2pmEarlyClose = new Holiday({
  name: 'Christmas Eve on Thursday',
  month: 12,
  day: 23,
  daysOfWeek: [Weekday.THURSDAY],
})

/**
 * Unscheduled US full closes recommended by the Bond Market Association or
 * SIFMA: the September 11 attacks, the day of mourning for Ronald Reagan,
 * Hurricane Sandy and the day of mourning for George H.W. Bush.
 */
export const USUnscheduledFullCloseAdhoc: DateTime[] = dates([
  '2001-09-11',
  '2001-09-12',
  '2004-06-11',
  '2012-10-30',
  '2018-12-05',
])

/** Unscheduled US 12:00 closes: the first day of Hurricane Sandy. */
export const USUnscheduled12pmEarlyCloseAdhoc: DateTime[] = dates([
  '2012-10-29',
])

/**
 * Unscheduled US 14:00 closes: the shortened sessions after the September 11
 * attacks, and the days of mourning for Gerald Ford and Jimmy Carter.
 */
export const USUnscheduled2pmEarlyCloseAdhoc: DateTime[] = dates([
  '2001-09-13',
  '2001-09-14',
  '2001-09-17',
  '2001-09-18',
  '2001-09-19',
  '2007-01-02',
  '2025-01-09',
])

export const UKNewYearsDay = new Holiday({
  name: 'New Years Day',
  month: 1,
  day: 1,
  observance: weekendToMonday,
})

export const UKGoodFriday = new Holiday({
  name: 'Good Friday',
  month: 1,
  day: 1,
  observance: easterOffset(-2),
})

export const UKEasterMonday = new Holiday({
  name: 'Easter Monday',
  month: 1,
  day: 1,
  observance: easterOffset(1),
})

export const UKMayDay = new Holiday({
  name: 'May Day',
  month: 5,
  day: 1,
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const UKSummerBank = new Holiday({
  name: 'Summer Bank Holiday',
  month: 8,
  day: 31,
  offset: weekdayOffset(Weekday.MONDAY, -1),
})

export const FridayChristmasEve = new Holiday({
  name: 'Friday Christmas Eve',
  month: 12,
  day: 24,
  daysOfWeek: [Weekday.FRIDAY],
})

export const UKChristmas = new Holiday({
  name: 'Christmas',
  month: 12,
  day: 25,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
})

export const UKWeekendChristmas = new Holiday({
  name: 'Weekend Christmas',
  month: 12,
  day: 27,
  daysOfWeek: [Weekday.MONDAY, Weekday.TUESDAY],
})

export const UKBoxingDay = new Holiday({
  name: 'Boxing Day',
  month: 12,
  day: 26,
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
})

export const UKWeekendBoxingDay = new Holiday({
  name: 'Weekend Boxing Day',
  month: 12,
  day: 28,
  daysOfWeek: [Weekday.MONDAY, Weekday.TUESDAY],
})

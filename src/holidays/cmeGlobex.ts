import { DateTime } from 'luxon'
import { Holiday } from '../core/Holiday.js'
import {
  easterOffset,
  nearestWorkday,
  plusOneDay,
  sundayToMonday,
  weekdayOffset,
} from '../utils/rules.js'
import { Weekday } from '../utils/constants.js'

/**
 * Holidays of the CME Globex products.
 *
 * Globex reworked its holiday schedule in 2022, closing outright for days it
 * had previously traded short and the other way about, so most holidays here
 * come in a pre-2022 and a from-2022 form. Ported from the reference
 * implementation's `holidays/cme_globex.py`.
 */

export const USNewYearsDay = new Holiday({
  name: 'New Years Day',
  month: 1,
  day: 1,
  startDate: DateTime.utc(1952, 9, 29),
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  observance: sundayToMonday,
})

export const USMartinLutherKingJrFrom2022 = new Holiday({
  name: 'Dr. Martin Luther King Jr. Day',
  month: 1,
  day: 1,
  startDate: DateTime.utc(2022, 1, 1),
  daysOfWeek: [
    Weekday.MONDAY,
    Weekday.TUESDAY,
    Weekday.WEDNESDAY,
    Weekday.THURSDAY,
    Weekday.FRIDAY,
  ],
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

export const USMartinLutherKingJrPre2022 = new Holiday({
  name: 'Dr. Martin Luther King Jr. Day',
  month: 1,
  day: 1,
  startDate: DateTime.utc(1998, 1, 1),
  endDate: DateTime.utc(2021, 12, 31),
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

export const USPresidentsDayFrom2022 = new Holiday({
  name: 'Presidents Day',
  month: 2,
  day: 1,
  startDate: DateTime.utc(2022, 1, 1),
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

export const USPresidentsDayPre2022 = new Holiday({
  name: 'Presidents Day',
  month: 2,
  day: 1,
  endDate: DateTime.utc(2021, 12, 31),
  offset: weekdayOffset(Weekday.MONDAY, 3),
})

export const GoodFriday = new Holiday({
  name: 'Good Friday 1908+',
  month: 1,
  day: 1,
  startDate: DateTime.utc(1908, 1, 1),
  observance: easterOffset(-2),
})

export const USMemorialDayFrom2022 = new Holiday({
  name: 'Memorial Day',
  month: 5,
  day: 25,
  startDate: DateTime.utc(2022, 1, 1),
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USMemorialDayPre2022 = new Holiday({
  name: 'Memorial Day',
  month: 5,
  day: 25,
  endDate: DateTime.utc(2021, 12, 31),
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USJuneteenthFrom2022 = new Holiday({
  name: 'Juneteenth Starting at 2022',
  month: 6,
  day: 19,
  startDate: DateTime.utc(2022, 6, 19),
  observance: nearestWorkday,
})

export const USIndependenceDayFrom2022 = new Holiday({
  name: 'July 4th',
  month: 7,
  day: 4,
  startDate: DateTime.utc(2022, 1, 1),
  observance: nearestWorkday,
})

/**
 * Juneteenth and Independence Day in the years energy and metals closed at
 * 13:30 for them. 2025 and 2026 are listed date by date instead.
 */
export const USJuneteenthFrom2022Through2025 = new Holiday({
  name: 'Juneteenth 2022 to 2025',
  month: 6,
  day: 19,
  startDate: DateTime.utc(2022, 6, 19),
  endDate: DateTime.utc(2025, 12, 31),
  observance: nearestWorkday,
})

export const USJuneteenthFrom2027 = new Holiday({
  name: 'Juneteenth from 2027',
  month: 6,
  day: 19,
  startDate: DateTime.utc(2027, 1, 1),
  observance: nearestWorkday,
})

export const USIndependenceDayFrom2022Through2024 = new Holiday({
  name: 'July 4th 2022 to 2024',
  month: 7,
  day: 4,
  startDate: DateTime.utc(2022, 1, 1),
  endDate: DateTime.utc(2024, 12, 31),
  observance: nearestWorkday,
})

export const USIndependenceDayFrom2027 = new Holiday({
  name: 'July 4th from 2027',
  month: 7,
  day: 4,
  startDate: DateTime.utc(2027, 1, 1),
  observance: nearestWorkday,
})

export const USIndependenceDayPre2022 = new Holiday({
  name: 'July 4th',
  month: 7,
  day: 4,
  endDate: DateTime.utc(2021, 12, 31),
  observance: nearestWorkday,
})

export const USLaborDayFrom2022 = new Holiday({
  name: 'Labor Day',
  month: 9,
  day: 1,
  startDate: DateTime.utc(2022, 1, 1),
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USLaborDayPre2022 = new Holiday({
  name: 'Labor Day',
  month: 9,
  day: 1,
  endDate: DateTime.utc(2021, 12, 31),
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USLaborDay = new Holiday({
  name: 'Labor Day',
  month: 9,
  day: 1,
  startDate: DateTime.utc(1887, 1, 1),
  offset: weekdayOffset(Weekday.MONDAY, 1),
})

export const USThanksgivingDayFrom2022 = new Holiday({
  name: 'Thanksgiving',
  month: 11,
  day: 1,
  startDate: DateTime.utc(2022, 1, 1),
  offset: weekdayOffset(Weekday.THURSDAY, 4),
})

export const USThanksgivingDayPre2022 = new Holiday({
  name: 'Thanksgiving',
  month: 11,
  day: 1,
  endDate: DateTime.utc(2021, 12, 31),
  offset: weekdayOffset(Weekday.THURSDAY, 4),
})

export const FridayAfterThanksgiving = new Holiday({
  name: 'Friday after Thanksgiving',
  month: 11,
  day: 1,
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

/**
 * The Friday after Thanksgiving, split where energy, metals, FX and crypto
 * moved their close on it to 13:45 in 2024, and from 2015, when grains and
 * oilseeds began closing at 12:05 on it.
 */
export const FridayAfterThanksgivingThrough2023 = new Holiday({
  name: 'Friday after Thanksgiving to 2023',
  month: 11,
  day: 1,
  endDate: DateTime.utc(2023, 12, 31),
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const FridayAfterThanksgivingFrom2024 = new Holiday({
  name: 'Friday after Thanksgiving from 2024',
  month: 11,
  day: 1,
  startDate: DateTime.utc(2024, 1, 1),
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const FridayAfterThanksgivingFrom2015 = new Holiday({
  name: 'Friday after Thanksgiving from 2015',
  month: 11,
  day: 1,
  startDate: DateTime.utc(2015, 1, 1),
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const USThanksgivingFriday2021Through2023 = new Holiday({
  name: 'Thanksgiving Friday 2021 to 2023',
  month: 11,
  day: 1,
  startDate: DateTime.utc(2021, 1, 1),
  endDate: DateTime.utc(2023, 12, 31),
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const USThanksgivingFridayPre2021 = new Holiday({
  name: 'Thanksgiving Friday',
  month: 11,
  day: 1,
  endDate: DateTime.utc(2020, 12, 31),
  offset: [weekdayOffset(Weekday.THURSDAY, 4), plusOneDay],
})

export const ChristmasCME = new Holiday({
  name: 'Christmas',
  month: 12,
  day: 25,
  startDate: DateTime.utc(1999, 1, 1),
  observance: nearestWorkday,
})

/**
 * Christmas Eve, Monday to Thursday only: when Christmas is a Saturday the
 * 24th is a full holiday. FX and crypto moved their close on it from 12:15
 * to 12:45 in 2024, and grains and oilseeds close at 12:05 on it from 2015.
 */
const CHRISTMAS_EVE_DAYS = [
  Weekday.MONDAY,
  Weekday.TUESDAY,
  Weekday.WEDNESDAY,
  Weekday.THURSDAY,
]

export const ChristmasEveThrough2023 = new Holiday({
  name: 'Christmas Eve to 2023',
  month: 12,
  day: 24,
  startDate: DateTime.utc(1993, 1, 1),
  endDate: DateTime.utc(2023, 12, 31),
  daysOfWeek: CHRISTMAS_EVE_DAYS,
})

export const ChristmasEveFrom2024 = new Holiday({
  name: 'Christmas Eve from 2024',
  month: 12,
  day: 24,
  startDate: DateTime.utc(2024, 1, 1),
  daysOfWeek: CHRISTMAS_EVE_DAYS,
})

export const ChristmasEveFrom2015 = new Holiday({
  name: 'Christmas Eve from 2015',
  month: 12,
  day: 24,
  startDate: DateTime.utc(2015, 1, 1),
  daysOfWeek: CHRISTMAS_EVE_DAYS,
})

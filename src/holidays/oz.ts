import { DateTime } from 'luxon'
import { Holiday } from '../core/Holiday.js'
import {
  nextMondayOrTuesday,
  previousFriday,
  weekdayOffset,
  weekendToMonday,
} from '../utils/rules.js'
import { Weekday } from '../utils/constants.js'

/**
 * Australian holidays, as the Sydney exchange observes them.
 *
 * Ported from the reference implementation's `holidays/oz.py`.
 */

/** New Year's Day, moved to the Monday when it falls at a weekend. */
export const OZNewYearsDay = new Holiday({
  name: "New Year's Day",
  month: 1,
  day: 1,
  observance: weekendToMonday,
})

/** Australia Day, likewise. */
export const AustraliaDay = new Holiday({
  name: 'Australia Day',
  month: 1,
  day: 26,
  observance: weekendToMonday,
})

/** ANZAC Day, observed on the date itself whatever day it falls on. */
export const AnzacDay = new Holiday({
  name: 'ANZAC Day',
  month: 4,
  day: 25,
})

/** The Queen's Birthday: the second Monday of June. */
export const QueensBirthday = new Holiday({
  name: "Queen's Birthday",
  month: 6,
  day: 1,
  offset: weekdayOffset(Weekday.MONDAY, 2),
})

/** Christmas, moved to the Monday when it falls at a weekend. */
export const OZChristmas = new Holiday({
  name: 'Christmas',
  month: 12,
  day: 25,
  observance: weekendToMonday,
})

/** Boxing Day, which follows Christmas onto the next free weekday. */
export const OZBoxingDay = new Holiday({
  name: 'Boxing Day',
  month: 12,
  day: 26,
  observance: nextMondayOrTuesday,
})

/**
 * Christmas Eve, brought back to the Friday when it falls at a weekend. From
 * 2022 a weekend Christmas Eve has no early close: ASX traded a full day on
 * the Fridays before in 2022 and 2023.
 */
export const OZChristmasEveBefore2022 = new Holiday({
  name: 'Christmas Eve',
  month: 12,
  day: 24,
  endDate: DateTime.utc(2021, 12, 31),
  observance: previousFriday,
})

export const OZChristmasEveFrom2022 = new Holiday({
  name: 'Christmas Eve',
  month: 12,
  day: 24,
  startDate: DateTime.utc(2022, 1, 1),
})

/** New Year's Eve, likewise. */
export const OZNewYearsEveBefore2022 = new Holiday({
  name: "New Year's Eve",
  month: 12,
  day: 31,
  endDate: DateTime.utc(2021, 12, 31),
  observance: previousFriday,
})

export const OZNewYearsEveFrom2022 = new Holiday({
  name: "New Year's Eve",
  month: 12,
  day: 31,
  startDate: DateTime.utc(2022, 1, 1),
})

/** One-off closures no rule describes. */
export const OZUniqueCloses: DateTime[] = [
  '1999-12-31', // Y2K, declared a non-trading day in July 1999
  '2010-04-26', // ANZAC Day fell on a Sunday
  '2011-04-26', // ANZAC Day fell on Easter Monday
  '2022-09-22', // the national day of mourning for Queen Elizabeth II
].map((d) => DateTime.fromISO(d, { zone: 'utc' }))

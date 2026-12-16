import { DateTime } from 'luxon'
import {
  MarketCalendar,
  SpecialTime,
  TimeOfDay,
} from '../core/MarketCalendar.js'
import { ProtectedDict } from '../core/classRegistry.js'
import { Dated } from '../utils/dated.js'
import { NSEClosedDay } from '../holidays/nse.js'

/**
 * The evening Muhurat sessions NSE holds on Diwali, opening at times
 * announced fresh each year. Their closes are in `SPECIAL_CLOSES`.
 */
const MUHURAT_OPENS: Array<[TimeOfDay, string[]]> = [
  [[13, 45], ['2025-10-21']],
  [[15, 45], ['2012-11-13']],
  [[16, 45], ['2011-10-26']],
  [
    [17, 0],
    ['2001-11-14', '2002-11-04'],
  ],
  [[17, 28], ['1998-10-19']],
  [
    [17, 30],
    ['2004-11-12', '2018-11-07'],
  ],
  [[17, 45], ['2015-11-11']],
  [
    [18, 0],
    ['2007-11-09', '2024-11-01'],
  ],
  [[18, 5], ['2005-11-01']],
  [
    [18, 15],
    ['2008-10-28', '2010-11-05', '2021-11-04', '2022-10-24'],
  ],
  [
    [18, 30],
    ['2000-10-26', '2014-10-23', '2017-10-19'],
  ],
]

/**
 * Closes that depart from the era's regular close: the Muhurat sessions,
 * the 2021-02-24 outage, the 2025 Muhurat session held in the afternoon,
 * and 1996-1999 weekdays when trading was extended or ended early on weekly
 * buy-in auction days. No announcements survive from the 1990s, so those
 * times are the observed bounds of continuous trading.
 */
const SPECIAL_CLOSES: Array<[TimeOfDay, string[]]> = [
  [[13, 15], ['1997-08-13']],
  [[14, 45], ['2025-10-21']],
  [[15, 29], ['1997-08-05']],
  [
    [15, 30],
    [
      '1997-10-15',
      '1997-10-22',
      '1997-10-29',
      '1997-11-06',
      '1997-11-12',
      '1997-11-20',
      '1997-11-26',
      '1997-12-03',
      '1997-12-10',
      '1997-12-17',
      '1997-12-24',
      '1997-12-31',
      '1998-01-07',
      '1998-01-14',
      '1998-01-21',
      '1998-01-29',
      '1998-02-05',
      '1998-02-11',
      '1998-02-18',
      '1998-02-25',
      '1998-03-05',
    ],
  ],
  [[15, 35], ['1997-07-04']],
  [
    [15, 36],
    ['1996-07-09', '1998-10-20'],
  ],
  [
    [15, 39],
    ['1997-07-08', '1997-07-29'],
  ],
  [[15, 40], ['1997-06-13']],
  [[15, 46], ['1998-09-17']],
  [[15, 47], ['1996-01-23']],
  [
    [15, 57],
    ['1996-09-30', '1996-10-03', '1997-02-03'],
  ],
  [
    [15, 58],
    [
      '1996-05-21',
      '1996-05-30',
      '1996-10-01',
      '1996-10-04',
      '1996-10-07',
      '1996-10-08',
      '1998-09-25',
      '1998-09-28',
      '1998-09-29',
      '1998-10-05',
      '1998-10-06',
      '1998-10-07',
      '1998-10-08',
    ],
  ],
  [
    [15, 59],
    [
      '1996-01-09',
      '1996-01-16',
      '1996-01-30',
      '1996-02-06',
      '1996-02-14',
      '1998-09-30',
      '1998-10-09',
    ],
  ],
  [
    [16, 0],
    ['1997-03-12', '1997-03-13', '1997-03-14', '1997-03-17', '1997-03-18'],
  ],
  [[16, 13], ['1996-03-13']],
  [
    [16, 14],
    [
      '1996-03-08',
      '1996-03-11',
      '1996-03-12',
      '1996-03-14',
      '1996-03-15',
      '1996-03-18',
    ],
  ],
  [[16, 16], ['1999-05-24']],
  [[16, 19], ['1999-04-16']],
  [[16, 23], ['1999-03-09']],
  [
    [16, 24],
    ['1999-03-10', '1999-03-11', '1999-03-12', '1999-03-18'],
  ],
  [
    [16, 25],
    ['1999-03-08', '1999-03-17', '1999-03-19'],
  ],
  [
    [16, 26],
    ['1999-02-24', '1999-03-16'],
  ],
  [
    [16, 27],
    ['1999-03-15', '1999-06-28'],
  ],
  [
    [16, 28],
    [
      '1996-04-25',
      '1996-05-01',
      '1996-07-11',
      '1996-07-31',
      '1996-08-01',
      '1998-03-16',
      '1998-03-18',
    ],
  ],
  [
    [16, 29],
    ['1996-02-09', '1998-03-09', '1998-03-10', '1998-03-12', '1998-03-17'],
  ],
  [[16, 30], ['1999-05-21']],
  [[16, 35], ['1997-04-01']],
  [[16, 56], ['1998-07-13']],
  [[16, 57], ['1997-01-06']],
  [[16, 58], ['1996-08-08']],
  [[16, 59], ['1998-03-24']],
  [
    [17, 0],
    ['2012-11-13', '2021-02-24'],
  ],
  [[17, 14], ['1997-05-30']],
  [[17, 28], ['1996-05-20']],
  [[18, 0], ['2011-10-26']],
  [
    [18, 15],
    ['2001-11-14', '2002-11-04'],
  ],
  [
    [18, 30],
    ['1996-07-22', '1998-06-01', '2018-11-07'],
  ],
  [
    [18, 45],
    ['2004-11-12', '2015-11-11'],
  ],
  [
    [19, 0],
    ['2007-11-09', '2024-11-01'],
  ],
  [
    [19, 15],
    ['2008-10-28', '2010-11-05', '2021-11-04', '2022-10-24'],
  ],
  [[19, 20], ['2005-11-01']],
  [[19, 29], ['1998-10-19']],
  [
    [19, 30],
    ['2014-10-23', '2017-10-19'],
  ],
  [[19, 45], ['2000-10-26']],
]

/** Read a table of times and dates as special times. */
const specials = (table: Array<[TimeOfDay, string[]]>): SpecialTime[] =>
  table.map(([time, dates]) => ({
    time,
    adhocDates: dates.map((d) => DateTime.fromISO(d, { zone: 'utc' })),
  }))

/**
 * National Stock Exchange of India.
 *
 * Covers 1996 to 2026, from NSE circulars, press coverage and observed
 * trading. Hours are era-dependent: a 09:55 open until 2010, 09:00 during
 * the 2010 pre-open auction pilot and 09:15 since 2010-10-18, with several
 * short-lived changes in 1997-1999. The times are those of continuous
 * trading; the pre-open auction and post-close session fall outside them.
 *
 * Muhurat trading on Diwali is a session, not a holiday, so those days are
 * kept open with their evening hours. A Muhurat session at a weekend, such
 * as 2023-11-12, cannot be shown, since sessions come from the weekmask.
 * The 2021-02-24 telecom failure halted trading from 11:40 to 15:45, and the
 * market reopened until 17:00.
 */
export class NSE extends MarketCalendar {
  static override aliases = ['NSE', 'XNSE']

  readonly name = 'NSE'
  override get fullName(): string {
    return 'National Stock Exchange of India'
  }
  readonly tz = 'Asia/Kolkata'

  override regularMarketTimes = new ProtectedDict<Dated<TimeOfDay | null>[]>([
    [
      'market_open',
      [
        { from: null, value: [10, 0] },
        { from: '1997-07-30', value: [9, 30] },
        { from: '1997-08-07', value: [9, 0] },
        { from: '1997-08-14', value: [9, 30] },
        { from: '1998-07-01', value: [10, 0] },
        { from: '1998-11-18', value: [9, 55] },
        { from: '2010-01-04', value: [9, 0] },
        { from: '2010-10-18', value: [9, 15] },
      ],
    ],
    [
      'market_close',
      [
        { from: null, value: [15, 30] },
        { from: '1997-07-30', value: [15, 0] },
        { from: '1997-08-07', value: [14, 30] },
        { from: '1997-08-14', value: [15, 0] },
        { from: '1997-09-29', value: [15, 30] },
        { from: '1997-10-10', value: [16, 0] },
        { from: '1998-05-18', value: [15, 30] },
        { from: '1998-11-18', value: [15, 45] },
        { from: '1999-06-09', value: [15, 30] },
      ],
    ],
  ])

  override adhocHolidays: DateTime[] = NSEClosedDay

  override specialTimes = {
    market_open: specials(MUHURAT_OPENS),
    market_close: specials(SPECIAL_CLOSES),
  }

  override interruptions = [
    {
      date: '2021-02-24',
      spans: [
        [
          [11, 40],
          [15, 45],
        ],
      ] as Array<[TimeOfDay, TimeOfDay]>,
    },
  ]
}

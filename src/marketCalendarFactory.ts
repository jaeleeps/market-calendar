import { MarketCalendar } from './core/MarketCalendar.js'
import { Registry } from './core/classRegistry.js'
import { NYSE } from './calendars/NYSE.js'
import {
  CMEAgriculture,
  CMEBond,
  CMEEquity,
  CMETradeDate,
} from './calendars/CME.js'
import { CBOEEquityOptions, CBOEIndexOptions, CFE } from './calendars/CBOE.js'
import { IEX } from './calendars/IEX.js'
import { JPX } from './calendars/JPX.js'
import { LSE } from './calendars/LSE.js'
import { TSX } from './calendars/TSX.js'
import { ASX } from './calendars/ASX.js'
import { Forex } from './calendars/Forex.js'
import { ICE } from './calendars/ICE.js'
import { EUREX, EUREXBond, EUREXPrePost, OSE, SIX } from './calendars/europe.js'
import {
  CMEGlobexCrypto,
  CMEGlobexEnergyAndMetals,
  CMEGlobexEquities,
  CMEGlobexFX,
  CMEGlobexFixedIncome,
  CMEGlobexGrains,
  CMEGlobexLivestock,
} from './calendars/CMEGlobex.js'
import { SIFMAJP, SIFMAUK, SIFMAUS } from './calendars/SIFMA.js'
import { BMF } from './calendars/BMF.js'
import { TASE } from './calendars/TASE.js'
import { BSE, NSE } from './calendars/BSE.js'
import { HKEX } from './calendars/HKEX.js'
import { SSE } from './calendars/SSE.js'

const registry = new Registry<MarketCalendar>()

/**
 * Register a calendar under its name and declared aliases.
 *
 * @param klass - A concrete MarketCalendar subclass
 */
export function registerCalendar(
  klass: (new () => MarketCalendar) & { aliases: string[] },
): void {
  const [name, ...aliases] = klass.aliases.length ? klass.aliases : [klass.name]
  registry.register(name, klass, aliases)
}

registerCalendar(NYSE)
registerCalendar(CMEEquity)
registerCalendar(CMEBond)
registerCalendar(CMETradeDate)
registerCalendar(CMEAgriculture)
registerCalendar(CFE)
registerCalendar(CBOEEquityOptions)
registerCalendar(CBOEIndexOptions)
registerCalendar(IEX)
registerCalendar(JPX)
registerCalendar(LSE)
registerCalendar(TSX)
registerCalendar(ASX)
registerCalendar(Forex)
registerCalendar(ICE)
registerCalendar(EUREX)
registerCalendar(EUREXBond)
registerCalendar(EUREXPrePost)
registerCalendar(OSE)
registerCalendar(SIX)
registerCalendar(CMEGlobexCrypto)
registerCalendar(CMEGlobexEnergyAndMetals)
registerCalendar(CMEGlobexEquities)
registerCalendar(CMEGlobexFX)
registerCalendar(CMEGlobexFixedIncome)
registerCalendar(CMEGlobexGrains)
registerCalendar(CMEGlobexLivestock)
registerCalendar(SIFMAJP)
registerCalendar(SIFMAUK)
registerCalendar(SIFMAUS)
registerCalendar(BMF)
registerCalendar(TASE)
registerCalendar(BSE)
registerCalendar(NSE)
registerCalendar(HKEX)
registerCalendar(SSE)

/**
 * Returns a new calendar instance for the given market code.
 *
 * @param name - Market code like "XNYS" or "NYSE"
 * @returns A concrete MarketCalendar instance
 * @throws Error if the calendar name is not registered
 */
export function getCalendar(name: string): MarketCalendar {
  return registry.create(name)
}

/**
 * Lists every registered calendar name and alias.
 *
 * @returns An array of names accepted by `getCalendar`
 */
export function calendarNames(): string[] {
  return registry.listNames()
}

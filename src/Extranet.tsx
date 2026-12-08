import { useMemo, useState } from 'react'
import './extranet.css'

type Lang = 'en' | 'ar'
type Cell = { avail: number; price: number; closed: boolean }
type Room = { id: string; total: number; base: number }
type Data = Record<string, Record<string, Cell>>
type SalesChoice = 'keep' | 'open' | 'closed'

const ROOMS: Room[] = [
  { id: 'std', total: 10, base: 120 },
  { id: 'dlx', total: 6, base: 180 },
  { id: 'ste', total: 3, base: 260 },
]
const DAYS = 14

const TEXT = {
  en: {
    title: 'Inventory & rates',
    note: 'Demo with made-up data. A recreation of a hotel extranet calendar.',
    rooms: { std: 'Standard double', dlx: 'Deluxe sea view', ste: 'Family suite' } as Record<string, string>,
    available: 'Available',
    price: 'Price',
    sales: 'Sales',
    open: 'Open',
    closed: 'Closed',
    bulk: 'Bulk update',
    room: 'Room',
    allRooms: 'All rooms',
    from: 'From',
    to: 'To',
    days: 'Days of the week',
    setAvail: 'Set availability',
    setPrice: 'Set price',
    salesLabel: 'Sales',
    keep: 'No change',
    summary: (n: number) => `This will update ${n} ${n === 1 ? 'date' : 'dates'}`,
    apply: 'Apply to calendar',
    unsaved: (n: number) => `${n} unsaved ${n === 1 ? 'change' : 'changes'}`,
    save: 'Save changes',
    discard: 'Discard',
    saved: 'All changes saved',
    errMax: (n: number) => `Max ${n} rooms`,
    errPrice: 'Enter a price above 0',
    fixErrors: 'Fix the highlighted cells to save',
    lang: 'العربية',
    ratesIn: 'Prices in USD per night',
  },
  ar: {
    title: 'المخزون والأسعار',
    note: 'بيانات تجريبية. إعادة إنشاء لتقويم لوحة تحكم الفنادق.',
    rooms: { std: 'غرفة مزدوجة قياسية', dlx: 'غرفة ديلوكس بإطلالة بحرية', ste: 'جناح عائلي' } as Record<string, string>,
    available: 'المتاح',
    price: 'السعر',
    sales: 'البيع',
    open: 'مفتوح',
    closed: 'مغلق',
    bulk: 'تعديل جماعي',
    room: 'الغرفة',
    allRooms: 'كل الغرف',
    from: 'من',
    to: 'إلى',
    days: 'أيام الأسبوع',
    setAvail: 'تحديد المتاح',
    setPrice: 'تحديد السعر',
    salesLabel: 'البيع',
    keep: 'بدون تغيير',
    summary: (n: number) => `سيتم تحديث ${n} تاريخًا`,
    apply: 'تطبيق على التقويم',
    unsaved: (n: number) => `تغييرات غير محفوظة: ${n}`,
    save: 'حفظ التغييرات',
    discard: 'تجاهل',
    saved: 'تم حفظ كل التغييرات',
    errMax: (n: number) => `الحد الأقصى ${n} غرف`,
    errPrice: 'أدخل سعرًا أكبر من 0',
    fixErrors: 'أصلح الخانات المظللة للحفظ',
    lang: 'English',
    ratesIn: 'الأسعار بالدولار لكل ليلة',
  },
}

const key = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const parseKey = (k: string) => {
  const [y, m, d] = k.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const addDays = (d: Date, n: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

const initData = (dates: string[]): Data => {
  const data: Data = {}
  ROOMS.forEach((room, ri) => {
    data[room.id] = {}
    dates.forEach((k, i) => {
      const dow = parseKey(k).getDay()
      const weekend = dow === 5 || dow === 6
      data[room.id][k] = {
        avail: Math.max(0, room.total - ((i * 7 + ri * 3) % 4) - (weekend ? 1 : 0)),
        price: Math.round(room.base * (weekend ? 1.25 : 1)),
        closed: room.id === 'std' && i === 9,
      }
    })
  })
  return data
}

const cellError = (c: Cell, room: Room): 'max' | 'price' | null => {
  if (!Number.isInteger(c.avail) || c.avail < 0 || c.avail > room.total) return 'max'
  if (!(c.price > 0)) return 'price'
  return null
}

export default function Extranet() {
  const [lang, setLang] = useState<Lang>('en')
  const t = TEXT[lang]
  const locale = lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB'

  const dates = useMemo(() => {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    return Array.from({ length: DAYS }, (_, i) => key(addDays(start, i)))
  }, [])
  const [saved, setSaved] = useState<Data>(() => initData(dates))
  const [data, setData] = useState<Data>(saved)

  const [bulkRoom, setBulkRoom] = useState('all')
  const [from, setFrom] = useState(dates[0])
  const [to, setTo] = useState(dates[6])
  const [weekdays, setWeekdays] = useState<number[]>([0, 1, 2, 3, 4, 5, 6])
  const [bulkAvail, setBulkAvail] = useState('')
  const [bulkPrice, setBulkPrice] = useState('')
  const [bulkSales, setBulkSales] = useState<SalesChoice>('keep')

  const fmtDay = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  const fmtDate = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' })

  const targetDates = dates.filter((k) => k >= from && k <= to && weekdays.includes(parseKey(k).getDay()))
  const hasChange = bulkAvail !== '' || bulkPrice !== '' || bulkSales !== 'keep'
  const canApply = targetDates.length > 0 && hasChange

  let dirty = 0
  let errors = 0
  for (const room of ROOMS) {
    for (const k of dates) {
      const a = data[room.id][k]
      const b = saved[room.id][k]
      if (a.avail !== b.avail || a.price !== b.price || a.closed !== b.closed) dirty++
      if (cellError(a, room)) errors++
    }
  }

  const setCell = (roomId: string, k: string, patch: Partial<Cell>) =>
    setData((d) => ({ ...d, [roomId]: { ...d[roomId], [k]: { ...d[roomId][k], ...patch } } }))

  const apply = () => {
    setData((d) => {
      const next: Data = { ...d }
      for (const room of ROOMS) {
        if (bulkRoom !== 'all' && bulkRoom !== room.id) continue
        const col = { ...d[room.id] }
        for (const k of targetDates) {
          const c = { ...col[k] }
          if (bulkAvail !== '') c.avail = Number(bulkAvail)
          if (bulkPrice !== '') c.price = Number(bulkPrice)
          if (bulkSales !== 'keep') c.closed = bulkSales === 'closed'
          col[k] = c
        }
        next[room.id] = col
      }
      return next
    })
    setBulkAvail('')
    setBulkPrice('')
    setBulkSales('keep')
  }

  const weekdayOrder = [1, 2, 3, 4, 5, 6, 0]
  const weekdayLabel = (dow: number) => fmtDay.format(new Date(2024, 0, 7 + dow))

  return (
    <div className="ex" dir={lang === 'ar' ? 'rtl' : 'ltr'} lang={lang}>
      <div className="ex-head">
        <div>
          <h3>{t.title}</h3>
          <p className="ex-note">{t.note}</p>
          <p className="ex-note">{t.ratesIn}</p>
        </div>
        <button className="ex-lang" type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
          {t.lang}
        </button>
      </div>

      <div className="ex-scroll">
        <table className="ex-grid">
          <thead>
            <tr>
              <th scope="col" className="ex-sticky" />
              {dates.map((k) => {
                const d = parseKey(k)
                const weekend = d.getDay() === 5 || d.getDay() === 6
                return (
                  <th key={k} scope="col" className={weekend ? 'ex-weekend' : ''}>
                    <span className="ex-dow">{fmtDay.format(d)}</span>
                    <span className="ex-date">{fmtDate.format(d)}</span>
                  </th>
                )
              })}
            </tr>
          </thead>
          {ROOMS.map((room) => (
            <tbody key={room.id}>
              <tr className="ex-roomrow">
                <th scope="rowgroup" colSpan={DAYS + 1} className="ex-sticky">
                  {t.rooms[room.id]}
                </th>
              </tr>
              <tr>
                <th scope="row" className="ex-sticky ex-rowlabel">{t.available}</th>
                {dates.map((k) => {
                  const c = data[room.id][k]
                  const err = cellError(c, room)
                  return (
                    <td key={k} className={c.closed ? 'ex-closed' : ''}>
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={room.total}
                        value={c.avail}
                        aria-label={`${t.rooms[room.id]}, ${fmtDate.format(parseKey(k))}, ${t.available}`}
                        aria-invalid={err === 'max'}
                        className={err === 'max' ? 'ex-bad' : ''}
                        title={err === 'max' ? t.errMax(room.total) : undefined}
                        onChange={(e) => setCell(room.id, k, { avail: Number(e.target.value) })}
                      />
                    </td>
                  )
                })}
              </tr>
              <tr>
                <th scope="row" className="ex-sticky ex-rowlabel">{t.price}</th>
                {dates.map((k) => {
                  const c = data[room.id][k]
                  const err = cellError(c, room)
                  return (
                    <td key={k} className={c.closed ? 'ex-closed' : ''}>
                      <input
                        type="number"
                        inputMode="decimal"
                        min={1}
                        value={c.price}
                        aria-label={`${t.rooms[room.id]}, ${fmtDate.format(parseKey(k))}, ${t.price}`}
                        aria-invalid={err === 'price'}
                        className={err === 'price' ? 'ex-bad' : ''}
                        title={err === 'price' ? t.errPrice : undefined}
                        onChange={(e) => setCell(room.id, k, { price: Number(e.target.value) })}
                      />
                    </td>
                  )
                })}
              </tr>
              <tr>
                <th scope="row" className="ex-sticky ex-rowlabel">{t.sales}</th>
                {dates.map((k) => {
                  const c = data[room.id][k]
                  return (
                    <td key={k} className={c.closed ? 'ex-closed' : ''}>
                      <button
                        type="button"
                        className={`ex-toggle ${c.closed ? 'is-closed' : 'is-open'}`}
                        aria-pressed={c.closed}
                        aria-label={`${t.rooms[room.id]}, ${fmtDate.format(parseKey(k))}, ${t.sales}: ${c.closed ? t.closed : t.open}`}
                        onClick={() => setCell(room.id, k, { closed: !c.closed })}
                      >
                        {c.closed ? t.closed : t.open}
                      </button>
                    </td>
                  )
                })}
              </tr>
            </tbody>
          ))}
        </table>
      </div>

      <div className="ex-savebar" role="status" aria-live="polite">
        <span>{errors > 0 ? t.fixErrors : dirty > 0 ? t.unsaved(dirty) : t.saved}</span>
        <span className="ex-actions">
          <button type="button" className="ex-ghost" disabled={dirty === 0} onClick={() => setData(saved)}>
            {t.discard}
          </button>
          <button
            type="button"
            className="ex-primary"
            disabled={dirty === 0 || errors > 0}
            onClick={() => setSaved(data)}
          >
            {t.save}
          </button>
        </span>
      </div>

      <form
        className="ex-bulk"
        onSubmit={(e) => {
          e.preventDefault()
          if (canApply) apply()
        }}
      >
        <h4>{t.bulk}</h4>
        <div className="ex-fields">
          <label>
            {t.room}
            <select value={bulkRoom} onChange={(e) => setBulkRoom(e.target.value)}>
              <option value="all">{t.allRooms}</option>
              {ROOMS.map((r) => (
                <option key={r.id} value={r.id}>{t.rooms[r.id]}</option>
              ))}
            </select>
          </label>
          <label>
            {t.from}
            <input type="date" value={from} min={dates[0]} max={dates[DAYS - 1]} onChange={(e) => setFrom(e.target.value)} />
          </label>
          <label>
            {t.to}
            <input type="date" value={to} min={dates[0]} max={dates[DAYS - 1]} onChange={(e) => setTo(e.target.value)} />
          </label>
        </div>

        <fieldset className="ex-days">
          <legend>{t.days}</legend>
          {weekdayOrder.map((dow) => {
            const on = weekdays.includes(dow)
            return (
              <button
                key={dow}
                type="button"
                className={`ex-chip ${on ? 'is-on' : ''}`}
                aria-pressed={on}
                onClick={() => setWeekdays((w) => (on ? w.filter((x) => x !== dow) : [...w, dow]))}
              >
                {weekdayLabel(dow)}
              </button>
            )
          })}
        </fieldset>

        <div className="ex-fields">
          <label>
            {t.setAvail}
            <input type="number" min={0} value={bulkAvail} onChange={(e) => setBulkAvail(e.target.value)} />
          </label>
          <label>
            {t.setPrice}
            <input type="number" min={1} value={bulkPrice} onChange={(e) => setBulkPrice(e.target.value)} />
          </label>
          <label>
            {t.salesLabel}
            <select value={bulkSales} onChange={(e) => setBulkSales(e.target.value as SalesChoice)}>
              <option value="keep">{t.keep}</option>
              <option value="open">{t.open}</option>
              <option value="closed">{t.closed}</option>
            </select>
          </label>
        </div>

        <div className="ex-applyrow">
          <span className="ex-summary">{t.summary(targetDates.length)}</span>
          <button type="submit" className="ex-primary" disabled={!canApply}>
            {t.apply}
          </button>
        </div>
      </form>
    </div>
  )
}

import { PRODUCTS } from '../data/products'
import { CONSULT_MESSAGE, orderMessage, waLink } from '../data/site'
import { WhatsAppIcon } from './ui'

export type Order = { productId: string; qty: string; date: string }

const QUICK_QTY = ['12', '50', '100', '500']

/** Tanggal lokal dalam format YYYY-MM-DD (format input date). */
function today() {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
}

function daysUntil(date: string) {
  return Math.round((Date.parse(date) - Date.parse(today())) / 86_400_000)
}

function buildMessage({ productId, qty, date }: Order, name: string) {
  const details = [
    Number(qty) > 0 && `Jumlah: ${qty} pcs`,
    productId && date && `Dibutuhkan tanggal: ${new Date(`${date}T00:00:00`).toLocaleDateString('id-ID', { dateStyle: 'long' })}`,
  ].filter(Boolean)
  return [orderMessage(name), ...details].join('\n')
}

const field = 'w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-base focus:border-forest focus:outline-2 focus:outline-brand'

export default function OrderForm({ order, onChange }: { order: Order; onChange: (o: Order) => void }) {
  const product = PRODUCTS.find((p) => p.id === order.productId) ?? PRODUCTS[0]
  const days = order.date ? daysUntil(order.date) : null

  return (
    <div id="hitung" className="scroll-mt-20 rounded-3xl border border-gray-200 bg-white p-5 shadow-xl sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        {product.image && (
          <img src={import.meta.env.BASE_URL + product.image} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
        )}
        <div>
          <h2 className="font-heading text-lg font-extrabold">Hitung pesananmu</h2>
          <p className="text-sm text-gray-600">Isi 3 hal, penawaran dikirim lewat WhatsApp.</p>
        </div>
      </div>

      <label className="mb-1 block text-sm font-semibold" htmlFor="produk">Mau bikin apa?</label>
      <select id="produk" className={field} value={product.id} onChange={(e) => onChange({ ...order, productId: e.target.value })}>
        {PRODUCTS.map((p) => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      <label className="mt-4 mb-1 block text-sm font-semibold" htmlFor="jumlah">Berapa pcs?</label>
      <input
        id="jumlah"
        type="number"
        inputMode="numeric"
        min="1"
        placeholder="Contoh: 75"
        className={field}
        value={order.qty}
        onChange={(e) => onChange({ ...order, qty: e.target.value })}
      />
      <div className="mt-2 flex gap-2">
        {QUICK_QTY.map((q) => (
          <button
            key={q}
            type="button"
            aria-pressed={order.qty === q}
            onClick={() => onChange({ ...order, qty: q })}
            className={`flex-1 cursor-pointer rounded-full border py-1.5 text-sm font-semibold ${
              order.qty === q ? 'border-forest bg-forest text-white' : 'border-gray-200 hover:border-brand'
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <label className="mt-4 mb-1 block text-sm font-semibold" htmlFor="tanggal">Dipakai tanggal berapa?</label>
      <input
        id="tanggal"
        type="date"
        min={today()}
        className={field}
        value={order.date}
        onChange={(e) => onChange({ ...order, date: e.target.value })}
      />
      <p aria-live="polite" className="mt-1 min-h-5 text-sm font-medium text-forest">
        {days !== null && days > 0 && `${days} hari lagi. Kirim sekarang supaya jadwal produksi bisa dicek.`}
        {days === 0 && 'Butuh hari ini? Tanyakan dulu ke admin.'}
      </p>

      <a
        href={waLink(buildMessage(order, product.name))}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-3 w-full py-3.5"
      >
        <WhatsAppIcon className="size-5" /> Minta harga via WhatsApp
      </a>
      <p className="mt-3 text-center text-sm text-gray-600">
        Gratis mockup desain sebelum produksi.{' '}
        <a href={waLink(CONSULT_MESSAGE)} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">
          Masih bingung? Konsultasi dulu
        </a>
      </p>
    </div>
  )
}

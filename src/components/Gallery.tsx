import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { CATEGORIES, PRODUCTS, type Category } from '../data/products'
import { SectionTitle } from './ui'

const FILTERS = ['Semua', ...CATEGORIES] as const

// Urutan tampilan. Foto pertama dan keenam tampil besar di filter "Semua".
const ORDER = ['seminar-kit', 'polo-bordir', 'mug', 'kaos-24s', 'payung', 'kaos-topi-rimba', 'jersey-fullprint', 'tas-spunbond', 'polo-sablon', 'box-souvenir']
const BIG: Record<number, string> = { 0: 'col-span-2 row-span-2', 5: 'col-span-2 row-span-2 md:col-start-3' }

const rank = (id: string) => (ORDER.indexOf(id) + 1) || ORDER.length + 1
const SORTED = [...PRODUCTS].sort((a, b) => rank(a.id) - rank(b.id))

export default function Gallery({ onPick }: { onPick: (productId: string) => void }) {
  const [filter, setFilter] = useState<'Semua' | Category>('Semua')
  const visible = SORTED.filter((p) => filter === 'Semua' || p.category === filter)

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <SectionTitle
        title="Sudah pernah kami kerjakan"
        subtitle="Foto asli hasil produksi Karya Negeri. Ketuk yang kamu suka, form pesanan langsung terisi."
      />
      <div role="group" aria-label="Filter kategori" className="mb-8 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${
              filter === f ? 'border-forest bg-forest text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-brand'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="grid grid-flow-dense grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
        {visible.map((p, i) => (
          <li key={p.id} className={filter === 'Semua' ? BIG[i] : undefined}>
            <button
              type="button"
              onClick={() => onPick(p.id)}
              aria-label={`Mau yang seperti ${p.name}`}
              className="group relative block aspect-square size-full cursor-pointer overflow-hidden rounded-2xl bg-brand/10 text-left"
            >
              {p.image && (
                <img src={import.meta.env.BASE_URL + p.image} alt={p.name} loading="lazy" className="size-full object-cover transition duration-300 group-hover:scale-105" />
              )}
              <span className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1.5 bg-gradient-to-t from-black/85 to-transparent p-2.5 pt-10 text-white sm:p-3 sm:pt-12">
                <span className="line-clamp-2 font-heading text-xs font-bold sm:text-sm">{p.name}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-forest group-hover:bg-brand group-hover:text-white">
                  Mau kayak gini <ArrowUp className="size-3" aria-hidden="true" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

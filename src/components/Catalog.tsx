import { useState } from 'react'
import { BookOpen, Gift, Shirt } from 'lucide-react'
import { CATEGORIES, PRODUCTS, type Category, type Product } from '../data/products'
import { orderMessage, waLink } from '../data/site'
import { SectionTitle, WhatsAppIcon } from './ui'

const PLACEHOLDER_ICON = {
  'Apparel & Konveksi': Shirt,
  'Seminar Kit': BookOpen,
  'Souvenir & Merchandise': Gift,
}

const FILTERS = ['Semua', ...CATEGORIES] as const

function ProductCard({ product }: { product: Product }) {
  const Icon = PLACEHOLDER_ICON[product.category]
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-square bg-brand/10">
        {product.image ? (
          <img src={import.meta.env.BASE_URL + product.image} alt={product.name} loading="lazy" className="size-full object-cover" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-forest">
            <Icon className="size-14" strokeWidth={1.25} aria-hidden="true" />
            <span className="text-xs">Foto segera hadir</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <span className="self-start rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
          {product.category}
        </span>
        <h3 className="font-heading text-sm font-bold sm:text-base">{product.name}</h3>
        <p className="hidden text-sm text-gray-600 sm:block">{product.description}</p>
        <a
          href={waLink(orderMessage(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Tanya atau order ${product.name} via WhatsApp`}
          className="btn-primary mt-auto w-full px-2 py-2 text-xs sm:text-sm"
        >
          <WhatsAppIcon className="size-4 shrink-0" />
          Tanya / Order via WA
        </a>
      </div>
    </article>
  )
}

export default function Catalog() {
  const [filter, setFilter] = useState<'Semua' | Category>('Semua')
  const visible = PRODUCTS.filter((p) => filter === 'Semua' || p.category === filter)

  return (
    <section id="katalog" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <SectionTitle
        title="Katalog Produk & Layanan"
        subtitle="Pilih kategori sesuai kebutuhan acara, seragam, atau promosi instansi Anda. Klik tombol pesan untuk mendapatkan penawaran harga terbaik."
      />
      <div role="group" aria-label="Filter kategori" className="mb-8 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition ${
              filter === f
                ? 'border-forest bg-forest text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-brand'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

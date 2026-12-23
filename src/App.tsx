import { useState } from 'react'
import { BadgeCheck, Clock, Layers, MapPin, Menu, PenTool, Phone, X } from 'lucide-react'
import Gallery from './components/Gallery'
import OrderForm, { type Order } from './components/OrderForm'
import { FacebookIcon, InstagramIcon, Logo, SectionTitle, WhatsAppIcon } from './components/ui'
import {
  CONSULT_MESSAGE, FACEBOOK_NAME, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL,
  MAPS_EMBED_URL, MAPS_URL, OPENING_HOURS, WA_ADMINS, WORKSHOP_ADDRESS, waLink,
} from './data/site'

const NAV = [
  ['Beranda', '#beranda'],
  ['Hasil Kerja', '#katalog'],
  ['Keunggulan', '#keunggulan'],
  ['Cara Order', '#cara-order'],
  ['Lokasi', '#lokasi'],
]

const VALUES = [
  { icon: BadgeCheck, title: 'Produk Berkualitas', text: 'Menggunakan bahan pilihan seperti Cotton Combed 24s, bordir rapi, serta hasil sablon dan fullprint yang tajam serta tahan lama.' },
  { icon: Clock, title: 'Pengerjaan Cepat & Tepat Waktu', text: 'Proses produksi terjadwal dan terkontrol agar pesanan event, seminar, atau pengadaan Anda selesai sesuai tenggat.' },
  { icon: Layers, title: 'Siap Satuan hingga Partai Besar', text: 'Untuk kebutuhan personal, kepanitiaan kampus, komunitas, hingga pengadaan resmi instansi dan perusahaan.' },
  { icon: PenTool, title: 'Gratis Konsultasi Desain', text: 'Belum punya desain siap cetak? Tim kami bantu menyesuaikan konsep dan mockup sebelum naik produksi.' },
]

const STEPS = [
  ['Pilih Produk & Konsultasi', 'Hubungi admin via WhatsApp, sebutkan produk, jumlah pesanan, dan deadline yang Anda butuhkan.'],
  ['Kirim Desain & Penawaran', 'Kirim file desain (atau diskusikan bersama tim kami). Kami kirimkan rincian harga dan estimasi pengerjaan.'],
  ['Proses Produksi', 'Setelah desain dan DP dikonfirmasi, pesanan masuk antrean produksi dengan kontrol kualitas ketat.'],
  ['Pelunasan & Pengiriman', 'Barang dicek dan dikemas rapi. Ambil langsung di workshop atau kami kirim ke lokasi Anda.'],
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#beranda" aria-label="Karya Negeri, ke beranda"><Logo /></a>
        <ul className="hidden gap-7 text-sm font-medium md:flex">
          {NAV.map(([label, href]) => (
            <li key={href}><a href={href} className="hover:text-forest">{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={waLink(CONSULT_MESSAGE)} {...external} className="btn-primary hidden px-4 py-2 text-sm sm:inline-flex">
            <WhatsAppIcon className="size-4" /> Order via WhatsApp
          </a>
          <button type="button" className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-gray-100 bg-white px-4 py-2 md:hidden">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={() => setOpen(false)} className="block py-3 font-medium">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

function Hero({ order, onChange }: { order: Order; onChange: (o: Order) => void }) {
  return (
    <section id="beranda" className="bg-gradient-to-br from-brand/15 via-white to-ink-light">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:py-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-forest shadow-sm">
            Percetakan • Konveksi • Pengadaan di Jember
          </p>
          <h1 className="font-heading text-3xl leading-tight font-extrabold text-balance sm:text-5xl">
            Acaramu sudah ada tanggalnya? <span className="text-forest">Pesan seragam & souvenirnya sekarang.</span>
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-gray-600 sm:text-lg">
            Konveksi dan percetakan custom di Jember: seragam instansi, kaos event, seminar kit, sampai souvenir. Satuan maupun partai besar.
          </p>
          <a href="#katalog" className="mt-5 inline-block font-semibold text-forest underline">Lihat hasil kerja kami</a>
        </div>
        <OrderForm order={order} onChange={onChange} />
      </div>
    </section>
  )
}

function Values() {
  return (
    <section id="keunggulan" className="bg-ink-light py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Mengapa Memilih Karya Negeri?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-gray-200 bg-white p-5">
              <Icon className="mb-4 size-9 text-brand" aria-hidden="true" />
              <h3 className="font-heading font-bold">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowToOrder() {
  return (
    <section id="cara-order" className="bg-ink-light py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle title="Cara Pemesanan" subtitle="Proses order praktis dari konsultasi hingga barang siap digunakan." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-forest font-heading font-extrabold text-white">{i + 1}</span>
              <h3 className="font-heading font-bold">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Location() {
  return (
    <section id="lokasi" className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
      <SectionTitle title="Mampir ke Workshop" subtitle="Lihat contoh bahan dan hasil produksi langsung di tempat kami." />
      <div className="grid overflow-hidden rounded-3xl border border-gray-200 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-8">
          <p className="flex gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden="true" /> {WORKSHOP_ADDRESS}
          </p>
          <p className="flex gap-3">
            <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" /> {OPENING_HOURS}
          </p>
          <a href={MAPS_URL} {...external} className="btn-primary self-start px-6 py-3">Petunjuk Arah</a>
        </div>
        <iframe
          src={MAPS_EMBED_URL}
          title="Peta lokasi workshop Karya Negeri"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full border-0 lg:h-96"
        />
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl bg-forest px-6 py-12 text-center text-white">
        <h2 className="mx-auto max-w-2xl font-heading text-2xl font-extrabold text-balance sm:text-3xl">
          Punya Kebutuhan Seragam, Seminar Kit, atau Merchandise Custom?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/85">
          Konsultasikan kebutuhan dan anggaran Anda sekarang. Dapatkan respons cepat dari tim Karya Negeri.
        </p>
        <a href={waLink(CONSULT_MESSAGE)} {...external} className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-forest hover:bg-gray-100">
          <WhatsAppIcon className="size-5" /> Hubungi Admin Sekarang
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-ink pt-14 pb-24 text-sm text-gray-300 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
        <div>
          <span className="inline-block rounded-xl bg-white px-4 py-3"><Logo className="h-14" /></span>
          <p className="mt-3">Partner terpercaya untuk kebutuhan percetakan, konveksi, dan pengadaan souvenir custom di Jember dan sekitarnya. Produk berkualitas, pengerjaan cepat.</p>
        </div>
        <div>
          <h2 className="mb-3 font-heading font-bold text-white">Kontak</h2>
          <ul className="space-y-3">
            {WA_ADMINS.map((a) => (
              <li key={a.number}>
                <a href={waLink(CONSULT_MESSAGE, a.number)} {...external} className="flex items-center gap-2 hover:text-brand">
                  <Phone className="size-4" aria-hidden="true" /> {a.display} ({a.label})
                </a>
              </li>
            ))}
            <li>
              <a href={INSTAGRAM_URL} {...external} className="flex items-center gap-2 hover:text-brand">
                <InstagramIcon className="size-4" /> {INSTAGRAM_HANDLE}
              </a>
            </li>
            <li>
              <a href={FACEBOOK_URL} {...external} className="flex items-center gap-2 hover:text-brand">
                <FacebookIcon className="size-4" /> {FACEBOOK_NAME}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-heading font-bold text-white">Workshop</h2>
          <a href={MAPS_URL} {...external} className="flex gap-2 hover:text-brand">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> {WORKSHOP_ADDRESS}
          </a>
          <p className="mt-3 flex items-center gap-2">
            <Clock className="size-4" aria-hidden="true" /> {OPENING_HOURS}
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-center">
        <p>© 2026 Karya Negeri. All rights reserved.</p>
        <p className="mt-1 text-xs text-gray-400">
          Powered by <a href="https://ichanz.web.id" {...external} className="underline hover:text-brand">ichanz.web.id</a>
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  const [order, setOrder] = useState<Order>({ productId: 'kaos-24s', qty: '', date: '' })

  const pick = (productId: string) => {
    setOrder((o) => ({ ...o, productId }))
    document.getElementById('hitung')?.scrollIntoView()
    document.getElementById('jumlah')?.focus({ preventScroll: true })
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero order={order} onChange={setOrder} />
        <Gallery onPick={pick} />
        <Values />
        <HowToOrder />
        <Location />
        <Cta />
      </main>
      <Footer />
      <a
        href={waLink(CONSULT_MESSAGE)}
        {...external}
        aria-label="Chat WhatsApp Karya Negeri"
        className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  )
}

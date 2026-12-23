import { useState } from 'react'
import { BadgeCheck, Clock, Layers, MapPin, Menu, PenTool, Phone, Shirt, X } from 'lucide-react'
import Catalog from './components/Catalog'
import { FacebookIcon, InstagramIcon, Logo, SectionTitle, WhatsAppIcon } from './components/ui'
import { PRODUCTS } from './data/products'
import {
  CONSULT_MESSAGE, FACEBOOK_NAME, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL,
  MAPS_URL, OPENING_HOURS, WA_ADMINS, WORKSHOP_ADDRESS, waLink,
} from './data/site'

const NAV = [
  ['Beranda', '#beranda'],
  ['Katalog', '#katalog'],
  ['Keunggulan', '#keunggulan'],
  ['Cara Order', '#cara-order'],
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

function Hero() {
  return (
    <section id="beranda" className="bg-gradient-to-br from-brand/15 via-white to-ink-light">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-forest shadow-sm">
            Percetakan • Konveksi • Pengadaan Barang
          </p>
          <h1 className="font-heading text-3xl leading-tight font-extrabold text-balance sm:text-5xl">
            Solusi Konveksi, Percetakan, & Pengadaan Custom Terpercaya di <span className="text-forest">Jember</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-gray-600 sm:text-lg">
            Dari seragam instansi, kaos event, hingga paket seminar kit dan souvenir. Produk berkualitas, pengerjaan cepat, dan siap kirim untuk kebutuhan satuan maupun partai besar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#katalog" className="btn-primary px-6 py-3">Lihat Katalog Produk</a>
            <a href={waLink(CONSULT_MESSAGE)} {...external} className="btn-outline px-6 py-3">
              <WhatsAppIcon className="size-5" /> Konsultasi via WhatsApp
            </a>
          </div>
        </div>
        <ul className="hidden grid-cols-2 gap-3 lg:grid" aria-hidden="true">
          {PRODUCTS.filter((p) => ['polo-bordir', 'jersey-fullprint', 'seminar-kit', 'mug'].includes(p.id)).map((p) => (
            <li key={p.id} className="relative aspect-square overflow-hidden rounded-2xl bg-forest text-white shadow-lg even:translate-y-6">
              {p.image ? (
                <img src={import.meta.env.BASE_URL + p.image} alt="" className="size-full object-cover" />
              ) : (
                <Shirt className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-2/3 text-white/50" strokeWidth={1.25} />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-black/40 p-3 font-heading text-sm font-bold">{p.name}</span>
            </li>
          ))}
        </ul>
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
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Values />
        <Catalog />
        <HowToOrder />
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

import Card from './components/Card'
import { Carousel } from 'flowbite-react'

export default function Page() {
  const sample = {
    title: 'Berita Utama',
    description: 'Ini adalah paragraf contoh untuk berita utama. Buat sesuai kreatifitasmu.',
    image: 'https://via.placeholder.com/600x300?text=Berita'
  }

  return (
    <div>
      {/* Full-width carousel */}
      <section className="w-full">
        <Carousel slideInterval={3000}>
          <img src="https://via.placeholder.com/1200x400?text=Slide+1" alt="slide1" className="w-full object-cover" />
          <img src="https://via.placeholder.com/1200x400?text=Slide+2" alt="slide2" className="w-full object-cover" />
          <img src="https://via.placeholder.com/1200x400?text=Slide+3" alt="slide3" className="w-full object-cover" />
        </Carousel>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Selamat Datang di Praktikum 5</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card title="Artikel 1" description="Deskripsi artikel pertama." image="https://via.placeholder.com/400x200?text=Artikel+1" />
          <Card title="Artikel 2" description="Deskripsi artikel kedua." image="https://via.placeholder.com/400x200?text=Artikel+2" />
          <Card title="Artikel 3" description="Deskripsi artikel ketiga." image="https://via.placeholder.com/400x200?text=Artikel+3" />
        </div>
      </section>
    </div>
  )
}

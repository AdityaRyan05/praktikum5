"use client";

export default function DetailPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      {/* Judul */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4 leading-tight">
        Inovasi Teknologi Menuju Dunia yang Lebih Cerdas dan Terhubung
      </h1>

      {/* Info penulis */}
      <div className="text-sm text-gray-500 mb-6">
        Ditulis oleh <span className="font-semibold">Aditya Ryan Wardana</span> • 16 Oktober 2025
      </div>

      {/* Gambar utama */}
      <div className="w-full mb-8">
        <img
          src="https://placehold.co/1200x500/10b981/ffffff?text=Inovasi+Teknologi"
          alt="Inovasi Teknologi"
          className="w-full h-auto rounded-lg shadow-md"
        />
        <p className="text-sm text-gray-500 italic mt-2 text-center">
          Gambar ilustrasi teknologi masa depan
        </p>
      </div>

      {/* Paragraf awal */}
      <article className="text-gray-700 leading-relaxed space-y-5">
        <p>
          Dunia sedang bergerak ke arah yang semakin digital dan otomatis. Hampir setiap aspek kehidupan kini tersentuh oleh teknologi—dari pendidikan, bisnis, hingga kesehatan. 
        </p>

        <p>
          Salah satu inovasi yang berkembang pesat adalah kecerdasan buatan (AI). Teknologi ini memungkinkan sistem komputer untuk belajar dari data dan mengenali pola.
        </p>

        {/* Gambar tengah */}
        <div className="w-full my-6">
          <img
            src="https://placehold.co/1000x400/0ea5e9/ffffff?text=Artificial+Intelligence"
            alt="Artificial Intelligence"
            className="w-full h-auto rounded-lg shadow-md"
          />
          <p className="text-sm text-gray-500 italic mt-2 text-center">
            Ilustrasi penerapan Artificial Intelligence
          </p>
        </div>

        <p>
          Selain AI, Internet of Things (IoT) juga berperan besar dalam menghubungkan perangkat di sekitar kita. Bayangkan rumah yang bisa menyalakan lampu sendiri, kulkas yang memantau stok makanan, atau mobil yang berkomunikasi dengan jalan raya.
        </p>

        {/* Gambar bawah */}
        <div className="w-full my-6">
          <img
            src="https://placehold.co/1000x400/f97316/ffffff?text=Future+Technology"
            alt="Future Technology"
            className="w-full h-auto rounded-lg shadow-md"
          />
          <p className="text-sm text-gray-500 italic mt-2 text-center">
            Inovasi teknologi masa depan
          </p>
        </div>

        <p>
          Dengan inovasi yang berpihak pada kemanusiaan, kita dapat mewujudkan masa depan yang tidak hanya cerdas, tetapi juga berkelanjutan.
        </p>
      </article>

      {/* Artikel terkait */}
      <div className="mt-12 border-t pt-6">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Artikel Terkait</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg hover:shadow-md transition">
            <h4 className="font-semibold">Mengenal Teknologi 5G dan Dampaknya</h4>
            <p className="text-sm text-gray-600 mt-1">
              Koneksi super cepat yang mengubah cara kita berkomunikasi dan bekerja.
            </p>
          </div>
          <div className="p-4 border rounded-lg hover:shadow-md transition">
            <h4 className="font-semibold">Blockchain di Dunia Nyata</h4>
            <p className="text-sm text-gray-600 mt-1">
              Dari mata uang kripto hingga transparansi data di sektor publik.
            </p>
          </div>
        </div>
      </div>

      {/* Tombol kembali */}
      <div className="mt-10 text-center">
        <a
          href="/"
          className="inline-block bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 transition"
        >
          ← Kembali ke Beranda
        </a>
      </div>
    </section>
  );
}

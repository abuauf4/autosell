"use client";

export default function Home() {
  const phone = "628123456789";

  const cars = [
    {
      nama: "Toyota Avanza 2024",
      harga: "Mulai 220 Jutaan",
      img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a",
    },
    {
      nama: "Honda Brio RS",
      harga: "Mulai 180 Jutaan",
      img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    },
    {
      nama: "Suzuki XL7 Hybrid",
      harga: "Mulai 260 Jutaan",
      img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    },
  ];

  return (
    <main className="bg-white text-gray-900">

      {/* HERO PREMIUM */}
      <section className="relative h-[90vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
          className="absolute w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 px-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Temukan Mobil Impian Anda
          </h1>
          <p className="text-lg md:text-xl mb-6 text-gray-200">
            Proses cepat, aman, dan langsung dibantu sales terpercaya
          </p>

          <a
            href={`https://wa.me/${phone}`}
            className="bg-green-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-600 transition"
          >
            Konsultasi via WhatsApp
          </a>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-12 text-center bg-gray-50">
        <h2 className="text-2xl font-bold mb-2">Andre Wijaya</h2>
        <p className="text-gray-600">Sales Mobil Profesional</p>

        <div className="flex justify-center gap-8 mt-6 text-sm text-gray-500">
          <div>
            <p className="text-xl font-bold text-black">100+</p>
            <p>Unit Terjual</p>
          </div>
          <div>
            <p className="text-xl font-bold text-black">5 Tahun</p>
            <p>Pengalaman</p>
          </div>
          <div>
            <p className="text-xl font-bold text-black">Fast</p>
            <p>Respon</p>
          </div>
        </div>
      </section>

      {/* CAR LIST PREMIUM */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Mobil Pilihan
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cars.map((car, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl overflow-hidden shadow hover:shadow-2xl transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={car.img}
                  className="w-full h-52 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-1">{car.nama}</h3>
                <p className="text-gray-600 mb-4">{car.harga}</p>

                <a
                  href={`/mobil/${car.nama.toLowerCase().includes("avanza") ? "avanza" :
                  car.nama.toLowerCase().includes("brio") ? "brio" : "xl7"}`}
                  className="block text-center bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Lihat Detail
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="bg-gray-50 py-16 text-center px-6">
        <h2 className="text-3xl font-bold mb-8">Testimoni Customer</h2>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-600">
              "Proses cepat banget, dibantu dari awal sampai selesai. Recommended!"
            </p>
            <p className="mt-3 font-semibold">- Budi, Jakarta</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-600">
              "Gak ribet, langsung deal. Pelayanan mantap!"
            </p>
            <p className="mt-3 font-semibold">- Andi, Bekasi</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-black text-white text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Siap Punya Mobil Baru?
        </h2>
        <p className="mb-6 text-gray-300">
          Konsultasi gratis sekarang juga
        </p>

        <a
          href={`https://wa.me/${phone}`}
          className="bg-green-500 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-600 transition"
        >
          Hubungi Sekarang
        </a>
      </section>

      {/* FLOATING BUTTON */}
      <a
        href={`https://wa.me/${phone}`}
        className="fixed bottom-5 right-5 bg-green-500 text-white px-5 py-3 rounded-full shadow-xl hover:bg-green-600"
      >
        Chat
      </a>
    </main>
  );
}
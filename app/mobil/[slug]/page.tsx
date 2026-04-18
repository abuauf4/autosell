"use client";

import { useParams } from "next/navigation";

export default function DetailMobil() {
  const { slug } = useParams();

  const cars: any = {
    avanza: {
      nama: "Toyota Avanza 2024",
      harga: "Rp 220.000.000",
      deskripsi: "Mobil keluarga terbaik, irit dan nyaman untuk perjalanan jauh.",
      img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a",
    },
    brio: {
      nama: "Honda Brio RS",
      harga: "Rp 180.000.000",
      deskripsi: "City car stylish, cocok untuk anak muda dan penggunaan harian.",
      img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    },
    xl7: {
      nama: "Suzuki XL7 Hybrid",
      harga: "Rp 260.000.000",
      deskripsi: "SUV modern dengan teknologi hybrid, nyaman dan bertenaga.",
      img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    },
  };

  const car = cars[slug as keyof typeof cars];

  const phone = "628123456789";

  if (!car) {
    return <div className="p-10 text-center">Mobil tidak ditemukan</div>;
  }

  return (
    <main className="bg-white text-gray-900 min-h-screen">

      {/* IMAGE */}
      <div className="h-[60vh] w-full">
        <img
          src={car.img}
          className="w-full h-full object-cover"
        />
      </div>

      {/* CONTENT */}
      <section className="max-w-4xl mx-auto px-6 py-10">

        <h1 className="text-3xl font-bold mb-2">{car.nama}</h1>
        <p className="text-xl text-green-600 font-semibold mb-4">
          {car.harga}
        </p>

        <p className="text-gray-600 mb-6">
          {car.deskripsi}
        </p>

        {/* CTA */}
        <a
          href={`https://wa.me/${phone}?text=Saya tertarik ${car.nama}`}
          className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600"
        >
          Chat WhatsApp
        </a>

      </section>

    </main>
  );
}
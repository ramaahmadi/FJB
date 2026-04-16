import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-12 md:py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            Platform Jual Beli
            <span className="text-primary"> Perumahan</span>
          </h1>
          <p className="text-base md:text-xl lg:text-2xl text-gray-600 mb-6 md:mb-8 max-w-3xl mx-auto">
            Komunitas perumahan terdepan yang membantu transaksi kebutuhan harian menjadi lebih rapi, cepat, terpercaya, dan menguntungkan bagi penjual lokal maupun warga.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4">
            <Link href="/marketplace">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 py-3 md:px-8 md:py-6 text-base md:text-lg w-full sm:w-auto">
                Mulai Belanja
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="px-6 py-3 md:px-8 md:py-6 text-base md:text-lg w-full sm:w-auto">
                Pelajari Lebih Lanjut
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

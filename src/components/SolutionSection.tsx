import { Card, CardContent } from "@/components/ui/card";

export default function SolutionSection() {
  return (
    <section className="py-12 md:py-20 px-4 bg-slate-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Solusi yang Ditawarkan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <Card className="bg-primary text-white border-primary">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Fase Awal</h3>
              <p className="text-lg leading-relaxed">
                Katalog digital dan sistem pemesanan terstruktur — penjual unggah produk, atur harga, terima order, dan pantau status pesanan.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-primary">Fase Lanjutan</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                Platform berkembang menjadi mini ERP untuk UMKM lokal dengan fitur stok, laporan penjualan, broadcast promo, subscription order, dan loyalitas pelanggan.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

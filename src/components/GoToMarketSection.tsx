import { Card, CardContent } from "@/components/ui/card";

export default function GoToMarketSection() {
  const marketStrategy = [
    {
      step: "01",
      title: "Pilot komunitas kecil",
      description: "1 perumahan, 3-5 penjual inti",
    },
    {
      step: "02",
      title: "Validasi transaksi",
      description: "Buktikan manfaat nyata bagi pembeli dan penjual",
    },
    {
      step: "03",
      title: "Perluasan organik",
      description: "Rekomendasi dan testimoni pengguna",
    },
    {
      step: "04",
      title: "Replikasi",
      description: "Bawa model ke perumahan lain",
    },
  ];

  const trustFactors = [
    "Akses terbatas untuk komunitas tertentu",
    "Verifikasi anggota komunitas",
    "Profil penjual yang jelas & sistem ulasan",
    "Respon cepat terhadap komplain",
    "Keterlibatan admin komunitas",
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 md:mb-8">
              Strategi Masuk Pasar
            </h2>
            <div className="space-y-4 md:space-y-6">
              {marketStrategy.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-bold text-lg md:text-xl">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm md:text-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 md:mb-8">
              Membangun Kepercayaan
            </h2>
            <Card className="bg-primary text-white border-primary">
              <CardContent className="p-8">
                <ul className="space-y-4">
                  {trustFactors.map((factor, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-white text-xl mt-1">✓</span>
                      <span className="text-lg">{factor}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

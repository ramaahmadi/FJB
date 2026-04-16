import { Card, CardContent } from "@/components/ui/card";

export default function SwotSection() {
  const swotData = [
    {
      title: "Kekuatan",
      items: [
        "Solusi masalah nyata di komunitas",
        "Model bisnis skala kecil yang bisa tumbuh",
        "Komunitas tertutup = lebih mudah membangun kepercayaan",
      ],
      icon: "💪",
    },
    {
      title: "Kelemahan",
      items: [
        "Butuh waktu untuk membangun kebiasaan baru",
        "Kompetisi dengan grup WhatsApp/Telegram",
        "Ketergantungan pada adopsi komunitas",
      ],
      icon: "⚠️",
    },
    {
      title: "Peluang",
      items: [
        "Pasarnya besar dan berulang (kebutuhan harian)",
        "UMKM lokal butuh digitalisasi",
        "Bisa dikembangkan ke berbagai perumahan",
      ],
      icon: "🎯",
    },
    {
      title: "Ancaman",
      items: [
        "Platform besar masuk ke segmen lokal",
        "Perubahan perilaku pengguna",
        "Regulasi yang membatasi",
      ],
      icon: "🚨",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Analisis SWOT
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Evaluasi kekuatan, kelemahan, peluang, dan ancaman untuk strategi yang lebih baik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          {swotData.map((item, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <span className="text-4xl block mb-4">{item.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.items.map((point, idx) => (
                    <li key={idx} className="text-gray-600 text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-red-50 border-2 border-red-200">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-red-900 mb-3">⚠️ Risiko Utama: Monetisasi Terlalu Cepat</h3>
            <p className="text-red-800 mb-4">
              Memaksakan monetisasi sebelum adopsi dan bukti nilai dapat menghambat pertumbuhan dan kehilangan kepercayaan komunitas.
            </p>
            <h4 className="font-semibold text-red-900 mb-2">Strategi Mitigasi:</h4>
            <ul className="space-y-1 text-red-800">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Fokus pada adopsi dan bukti nilai terlebih dahulu
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Monetisasi bertahap setelah mencapai critical mass
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Model freemium dengan fitur premium yang jelas manfaatnya
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

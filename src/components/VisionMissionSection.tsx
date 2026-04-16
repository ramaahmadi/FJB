import { Card, CardContent } from "@/components/ui/card";

export default function VisionMissionSection() {
  const values = [
    {
      title: "Lebih Terpercaya",
      description: "Berbasis komunitas tertutup dengan verifikasi anggota.",
      icon: "🛡️",
    },
    {
      title: "Bisa Berkembang",
      description: "Dari katalog sederhana hingga sistem bisnis profesional untuk UMKM.",
      icon: "📈",
    },
    {
      title: "Lebih Cepat",
      description: "Proses order lebih singkat dibanding chat manual.",
      icon: "⚡",
    },
    {
      title: "Ekonomi Lokal",
      description: "Mendorong pertumbuhan usaha kecil di tingkat komunitas perumahan.",
      icon: "👥",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Visi, Misi, dan Nilai
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Platform yang didirikan untuk membantu komunitas perumahan bertransaksi dengan lebih baik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
          {values.map((value, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{value.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

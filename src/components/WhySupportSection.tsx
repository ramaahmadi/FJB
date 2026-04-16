import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function WhySupportSection() {
  const supportTypes = [
    {
      title: "Tim Inti",
      description: "Bergabung sebagai tech, bisnis, atau operasional.",
      icon: "💻",
    },
    {
      title: "Penjual Percontohan",
      description: "Jadi seller pertama di komunitas pilot.",
      icon: "🛒",
    },
    {
      title: "Mitra Komunitas",
      description: "RT/RW atau pengelola perumahan sebagai mitra.",
      icon: "🏠",
    },
    {
      title: "Investor",
      description: "Dukung digitalisasi ekonomi lokal dari tahap awal.",
      icon: "💼",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-slate-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Layak Didukung & Call to Action
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Masalahnya nyata, pasarnya berulang, bisa dimulai kecil dengan biaya rendah, dan berpotensi menjadi produk SaaS bernilai tinggi bagi UMKM dan komunitas perumahan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          {supportTypes.map((type, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{type.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{type.title}</h3>
                    <p className="text-gray-600">{type.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg">
            Hubungi Kami
          </Button>
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 px-8 py-6 text-lg">
            Unduh Proposal Lengkap
          </Button>
        </div>
      </div>
    </section>
  );
}

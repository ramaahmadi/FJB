import { Card, CardContent } from "@/components/ui/card";

export default function TargetUsersSection() {
  const users = [
    {
      title: "Penjual",
      description: "Pedagang makanan rumahan, penjual sayur dan sembako, penjual gas dan galon, UMKM lokal, reseller",
      icon: "🏪",
    },
    {
      title: "Pembeli",
      description: "Warga perumahan, ibu rumah tangga, karyawan, keluarga",
      icon: "👨‍👩‍👧‍👦",
    },
    {
      title: "Mitra Ekosistem",
      description: "Ketua RT/RW, pengelola cluster, kurir lokal, komunitas warga, investor",
      icon: "🤝",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-br from-slate-50 to-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Target Pengguna & Ekosistem
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Menghubungkan penjual, pembeli, dan mitra ekosistem dalam satu platform komunitas perumahan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {users.map((user, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow text-center">
              <CardContent className="p-8">
                <span className="text-6xl block mb-4">{user.icon}</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{user.title}</h3>
                <p className="text-gray-600 leading-relaxed">{user.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

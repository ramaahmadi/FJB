import { Card, CardContent } from "@/components/ui/card";

export default function ProblemSection() {
  const problems = [
    {
      title: "Informasi Tenggelam",
      description: "Produk mudah hilang di antara tumpukan pesan chat yang tidak terstruktur.",
    },
    {
      title: "Order Tidak Rapi",
      description: "Tidak ada sistem order terstruktur — pesanan dicatat manual dan rawan terlewat.",
    },
    {
      title: "Tanpa Data Usaha",
      description: "Penjual tidak memiliki pencatatan transaksi untuk memahami performa bisnisnya.",
    },
    {
      title: "Pengalaman Buruk",
      description: "Pembeli harus mencari produk dan menghubungi penjual satu per satu secara manual.",
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Masalah yang Ingin Diselesaikan
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Jual-beli di grup chat menimbulkan banyak masalah nyata yang menghambat penjual dan pembeli setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {problems.map((problem, index) => (
            <Card key={index} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{problem.title}</h3>
                <p className="text-gray-600">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

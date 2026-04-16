"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useItemStore } from "@/lib/store";
import { useAuthStore } from "@/lib/authStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import EditItemForm from "@/components/EditItemForm";

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { getItem } = useItemStore();
  const { user } = useAuthStore();
  const item = getItem(params.id as string);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  if (!item) {
    return (
      <div className="min-h-screen pb-20 md:pb-0">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Barang tidak ditemukan</h1>
            <Button onClick={() => router.push("/")}>Kembali ke Beranda</Button>
          </div>
        </div>
      </div>
    );
  }

  // Check if current user is the owner of the item
  const isOwner = user && item.userId === user.phone;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  const formatWhatsApp = (phone: string, title: string) => {
    const message = `Halo, saya tertarik dengan "${title}" yang Anda jual di forum perumahan.`;
    const cleanPhone = phone.replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <Button onClick={() => router.push("/marketplace")} variant="outline">
            ← Kembali ke Marketplace
          </Button>
          {isOwner && (
            <Button onClick={() => setIsEditDialogOpen(true)} className="bg-primary hover:bg-primary/90">
              Edit Barang
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="text-base px-3 py-1">{item.category}</Badge>
                  <span className="text-sm text-gray-500">{formatDate(item.createdAt)}</span>
                </div>
                <CardTitle className="text-2xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {item.images && item.images.length > 0 && (
                  <div className="mb-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {item.images.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${item.title} - Foto ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-gray-600 mb-4">{item.description}</p>

                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-3">Lokasi</h2>
                  <p className="text-gray-700 flex items-center gap-2">
                    <span className="text-2xl">📍</span>
                    {item.location}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-2xl">Harga</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold text-green-600 mb-6">{formatPrice(item.price)}</p>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👤</span>
                    <div>
                      <p className="font-semibold">{item.seller}</p>
                      <p className="text-sm text-gray-500">Penjual</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📱</span>
                    <div>
                      <p className="font-semibold">{item.phone}</p>
                      <p className="text-sm text-gray-500">WhatsApp/Telepon</p>
                    </div>
                  </div>
                </div>

                <a
                  href={formatWhatsApp(item.phone, item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                    Hubungi Penjual via WhatsApp
                  </Button>
                </a>

                <Button
                  onClick={() => router.push("/marketplace")}
                  variant="outline"
                  className="w-full mt-3"
                >
                  Lihat Barang Lainnya
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto w-[95vw] md:w-full">
          <DialogHeader>
            <DialogTitle>Edit Barang</DialogTitle>
          </DialogHeader>
          <EditItemForm item={item} onClose={() => setIsEditDialogOpen(false)} />
        </DialogContent>
      </Dialog>

      <MobileNav />
    </div>
  );
}

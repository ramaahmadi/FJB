"use client";

import { useState } from "react";
import { useItemStore } from "@/lib/store";
import { useAuthStore } from "@/lib/authStore";
import { categories } from "@/types/item";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AddItemFormProps {
  onClose?: () => void;
}

export default function AddItemForm({ onClose }: AddItemFormProps) {
  const { addItem } = useItemStore();
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    location: "",
    seller: "",
    phone: "",
    images: [] as string[],
  });
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, base64],
        }));
        setImagePreviews((prev) => [...prev, base64]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.price || !formData.category || !formData.location || !formData.seller || !formData.phone) {
      alert("Mohon lengkapi semua field yang wajib diisi");
      return;
    }

    addItem({
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      price: parseInt(formData.price),
      category: formData.category,
      location: formData.location,
      seller: formData.seller,
      phone: formData.phone,
      images: formData.images,
      createdAt: new Date(),
      userId: user?.phone || "",
    });

    setFormData({
      title: "",
      description: "",
      price: "",
      category: "",
      location: "",
      seller: "",
      phone: "",
      images: [],
    });
    setImagePreviews([]);

    alert("Barang berhasil ditambahkan!");
    if (onClose) {
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Judul Barang *</label>
        <Input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Contoh: Sofa Ruang Tamu"
          required
          className="h-12"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Foto Barang</label>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="w-full text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Maksimal 5 foto (JPG, PNG)</p>
        </div>
        {imagePreviews.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {imagePreviews.map((preview, index) => (
              <div key={index} className="relative">
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-24 object-cover rounded"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Deskripsi</label>
        <Textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Jelaskan kondisi dan detail barang..."
          rows={3}
          className="min-h-[80px]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Harga (Rp) *</label>
        <Input
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          placeholder="2500000"
          required
          className="h-12"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Kategori *</label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value || "" })}>
          <SelectTrigger className="h-12">
            <SelectValue placeholder="Pilih kategori" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Lokasi (Cluster/Rumah) *</label>
        <Input
          type="text"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="Contoh: Cluster A No. 12"
          required
          className="h-12"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Nama Penjual *</label>
        <Input
          type="text"
          value={formData.seller}
          onChange={(e) => setFormData({ ...formData, seller: e.target.value })}
          placeholder="Nama lengkap"
          required
          className="h-12"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">No. Telepon/WA *</label>
        <Input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="08xxxxxxxxxx"
          required
          className="h-12"
        />
      </div>

      <Button type="submit" className="w-full h-12 text-base">
        Posting Barang
      </Button>
    </form>
  );
}

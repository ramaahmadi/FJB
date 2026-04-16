import Header from "@/components/Header";
import MobileNav from "@/components/MobileNav";
import ItemList from "@/components/ItemList";

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Header />
      <ItemList />
      <MobileNav />
    </div>
  );
}

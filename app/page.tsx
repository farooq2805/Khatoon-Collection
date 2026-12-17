import HomeSlider from "@/components/HomeSlider";
import ProductCodeSearch from "@/components/home/ProductCodeSearch";
import CategoryStrip from "@/components/home/CategoryStrip";
import BestSellingSection from "@/components/home/BestSellingSection";
import NewArrivalsClearance from "@/components/home/NewArrivalsClearance";
import CustomerReviews from "@/components/home/CustomerReviews";
import HeritageBrand from "@/components/home/HeritageBrand";
import WhatsAppVIP from "@/components/home/WhatsAppVIP";
import { reportSystemError } from "@/utils/errorHandler";

export const revalidate = 60;

async function fetchWithReporting(url: string, tag: string) {
  try {
    const res = await fetch(url, {
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      throw new Error(`API returned status ${res.status}`);
    }
    return await res.json();
  } catch (e: any) {
    console.error(`Fetching ${tag} failed:`, e);
    reportSystemError(`Homepage Fetch - ${tag}`, e, { url }).catch(() => {});
    return null;
  }
}

const PREMIUM_NAMES: Record<string, string> = {
  "Daily Wear": "Cotton Prints",
  "Premium Daily wear": "Cotton Patchwork",
  "Premium Daily Wear": "Cotton Patchwork",
  "Mausummery Collection": "Mausummery Luxe",
  "Premium Rayon Suit": "Office Casuals",
  "Cord-set & Kaftan Collection": "Viral Kaftan",
  "Cord-Set & Kaftan": "Viral Kaftan",
  "Farshi Collection": "Royal Farshi",
  "Viral Suit": "Trending Suits",
  "Premium Branded Collection": "Designer Brands",
  "Plus Size": "Plus Size Queens",
  "Party Wear": "Party Glam",
};

async function getHomeData() {
  const api = process.env.NEXT_PUBLIC_API_URL ||
    process.env.API_URL ||
    "https://api.khatooncollection.in/api";

  const [catRes, productsRes] = await Promise.all([
    fetchWithReporting(`${api}/categories`, "categories"),
    fetchWithReporting(`${api}/publicproducts?limit=16&sort=newest`, "publicproducts"),
  ]);

  const rawCategories = Array.isArray(catRes?.data) ? catRes.data : [];
  const categoriesData = rawCategories.map((c: any) => ({
    ...c,
    name: PREMIUM_NAMES[c.name] || c.name,
  }));

  return {
    categoriesData,
    productsData: Array.isArray(productsRes?.data) ? productsRes.data : [],
  };
}

export default async function HomePage() {
  const { categoriesData, productsData } = await getHomeData();

  return (
    <main>
      {/* Full-screen Hero Slider */}
      <HomeSlider />

      {/* Product Code Search — conversion driver for returning customers */}
      <ProductCodeSearch />

      {/* Shop by Categories — visual grid */}
      <CategoryStrip initialData={categoriesData} />

      {/* Best Sellers */}
      <BestSellingSection initialData={productsData} />

      {/* New Arrivals */}
      <NewArrivalsClearance initialData={productsData} />

      {/* Customer Reviews — Social Proof */}
      <CustomerReviews />

      {/* Heritage / Brand Story */}
      <HeritageBrand />

      {/* WhatsApp VIP Signup */}
      <WhatsAppVIP />
    </main>
  );
}

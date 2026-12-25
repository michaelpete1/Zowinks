import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata("Order Form", "Review products and prepare an order with Zowkins Enterprise Ltd.", "/cart");

export default function CartLayout({ children }: { children: React.ReactNode }) {
  return children;
}

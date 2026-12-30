import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { StoreProvider } from "@/components/store-context";
import { getStoreBySlug, requireStore } from "@/lib/store";
import { ModalProvider } from "@/providers/modal-provider";

export async function generateMetadata({ params }: { params: Promise<{ store: string }> }): Promise<Metadata> {
  const store = await getStoreBySlug((await params).store);
  if (!store) return { title: "Store not found" };
  return {
    title: { default: store.name, template: `%s | ${store.name}` },
    description: `Shop ${store.name} by category, size and color.`,
  };
}

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ store: string }>;
}) {
  const store = await requireStore((await params).store);

  return (
    <StoreProvider store={store}>
      <Navbar store={store} />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer store={store} />
      {/* inside StoreProvider so links in the quick view stay in this store */}
      <ModalProvider />
    </StoreProvider>
  );
}

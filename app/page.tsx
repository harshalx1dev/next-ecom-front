import { SafeImage } from "@/components/ui/safe-image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark, BrandWordmark } from "@/components/brand-mark";
import { ThemeSegmented } from "@/components/theme-toggle";
import { Container } from "@/components/ui/container";
import { BRAND_NAME } from "@/lib/brand";
import { getPublicStores } from "@/lib/store";

export const revalidate = 0;

export const metadata = {
  title: "Stores",
  description: `Browse the stores on ${BRAND_NAME}.`,
};

const StoresPage = async () => {
  const stores = await getPublicStores();

  return (
    <>
      <header className="border-b border-line">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <span className="flex items-center gap-2.5 font-display text-[21px] font-bold tracking-[-0.04em] text-ink">
              <BrandMark className="size-[26px] text-mint" />
              <BrandWordmark />
            </span>
            <ThemeSegmented iconOnly className="sm:hidden" />
            <ThemeSegmented className="hidden sm:inline-flex" />
          </div>
        </Container>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Container>
          <div className="pb-16 pt-12 sm:pt-16">
            <h1 className="h-section">
              <span>Choose a store</span>
              <span>Each store has its own catalog, cart and checkout.</span>
            </h1>

            {stores.length ? (
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {stores.map((store) => {
                  const cover = store.billboards[0]?.imageUrl;
                  return (
                    <li key={store.id}>
                      <Link
                        href={`/${store.slug}`}
                        className="group block overflow-hidden rounded-card border border-line bg-surface transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-ink-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                      >
                        <div className="relative aspect-[16/10] bg-raised">
                          {cover && (
                            <SafeImage
                              src={cover}
                              alt=""
                              fill
                              unoptimized
              loading="eager"
                              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
                            />
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-4 p-5">
                          <div className="min-w-0">
                            <h2 className="truncate font-display text-xl font-bold tracking-[-0.03em] text-ink">
                              {store.name}
                            </h2>
                            <p className="mt-1 text-sm text-ink-2">
                              {store._count.products} {store._count.products === 1 ? "product" : "products"}
                              {" · "}
                              {store._count.categories} {store._count.categories === 1 ? "category" : "categories"}
                            </p>
                          </div>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-5 shrink-0 text-dim transition-colors duration-300 group-hover:text-mint"
                          />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-10 text-ink-2">No stores are open right now.</p>
            )}
          </div>
        </Container>
      </main>
    </>
  );
};

export default StoresPage;

import Link from "@/components/store-link";
import { getCategories } from "@/actions/get-categories";
import { BrandMark } from "./brand-mark";
import { Container } from "./ui/container";
import { ThemeSegmented } from "./theme-toggle";
import type { StoreInfo } from "@/lib/store";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center rounded-md text-[15px] text-ink-2 transition-colors duration-300 hover:text-mint";

export const Footer = async ({ store }: { store: StoreInfo }) => {
  const categories = await getCategories(store.id);
  const BRAND_NAME = store.name;

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pb-12 pt-14 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex min-h-11 w-fit items-center gap-2.5 font-display text-xl font-bold tracking-[-0.04em] text-ink">
              <BrandMark className="size-6 text-mint" />
              {BRAND_NAME}
            </Link>
            <p className="mono mt-4 text-[13px] text-dim">
              &copy; {new Date().getFullYear()} {BRAND_NAME}
            </p>
          </div>

          <nav aria-label="Shop">
            <h2 className="font-display text-sm font-medium text-dim">Shop</h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <Link href="/products" className={linkClass}>All products</Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/categories/${category.id}`} className={linkClass}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help">
            <h2 className="font-display text-sm font-medium text-dim">Help</h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <Link href="/orders" className={linkClass}>Orders</Link>
              </li>
              <li>
                <Link href="/cart" className={linkClass}>Cart</Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="font-display text-sm font-medium text-dim">Theme</h2>
            <ThemeSegmented className="mt-3" />
          </div>
        </div>
      </Container>

      {/* oversized wordmark, cropped by the page edge */}
      <div aria-hidden="true" className="select-none overflow-hidden text-center" style={{ fontSize: "clamp(5.5rem, 24vw, 22rem)", height: "0.62em" }}>
        <div className="wordmark">{BRAND_NAME}</div>
      </div>
    </footer>
  );
};

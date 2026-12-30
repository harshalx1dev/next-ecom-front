import Link from "@/components/store-link";
import { Container } from "./ui/container";
import { MainNav } from "./main-nav";
import { getCategories } from "@/actions/get-categories";
import { NavbarActions } from "./navbar-actions";
import MobileNavbar from "@/components/mobile-navbar";
import { NavShell } from "./nav-shell";
import { BrandMark } from "./brand-mark";
import { SearchForm } from "./search-form";
import type { StoreInfo } from "@/lib/store";

export const revalidate = 0;

export const Navbar = async ({ store }: { store: StoreInfo }) => {
  const categoriesData = await getCategories(store.id);

  return (
    <NavShell>
      <Container>
        <div className="flex h-16 items-center gap-3 sm:gap-6">
          <Link
            href="/"
            aria-label={`${store.name} home`}
            className="-ml-1 flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full px-1 font-display text-[21px] font-bold tracking-[-0.04em] text-ink"
          >
            <BrandMark className="size-[26px] text-mint" />
            {store.name}
          </Link>
          <div className="hidden lg:block">
            <MainNav data={categoriesData} />
          </div>
          <SearchForm className="ml-auto hidden w-56 xl:block" />
          <NavbarActions />
          <div className="block lg:hidden">
            <MobileNavbar data={categoriesData} />
          </div>
        </div>
      </Container>
    </NavShell>
  );
};

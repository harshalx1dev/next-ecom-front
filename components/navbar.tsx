import Link from "next/link";
import { Container } from "./ui/container";
import { MainNav } from "./main-nav";
import { getCategories } from "@/actions/get-categories";
import { NavbarActions } from "./navbar-actions";
import MobileNavbar from "@/components/mobile-navbar";
import { NavShell } from "./nav-shell";
import { BrandMark } from "./brand-mark";
import { BRAND_NAME } from "@/lib/brand";

export const revalidate = 0;

export const Navbar = async () => {
  const categoriesData = await getCategories();

  return (
    <NavShell>
      <Container>
        <div className="flex h-16 items-center gap-3 sm:gap-6">
          <Link
            href="/"
            aria-label={`${BRAND_NAME} home`}
            className="-ml-1 flex items-center gap-2.5 rounded-full px-1 font-display text-[21px] font-bold tracking-[-0.04em] text-ink"
          >
            <BrandMark className="size-[26px] text-mint" />
            {BRAND_NAME}
          </Link>
          <div className="hidden lg:block">
            <MainNav data={categoriesData} />
          </div>
          <NavbarActions />
          <div className="block lg:hidden">
            <MobileNavbar data={categoriesData} />
          </div>
        </div>
      </Container>
    </NavShell>
  );
};

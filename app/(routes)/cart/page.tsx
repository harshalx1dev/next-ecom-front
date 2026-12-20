import { getProducts } from "@/actions/get-products";
import { Container } from "@/components/ui/container";
import { CartView } from "./_components/cart-view";
import { Suspense } from "react";

export const revalidate = 0;

export const metadata = {
  title: "Cart",
};

const CartPage = async () => {
  const featured = await getProducts({ isFeatured: true });

  return (
    <Container>
      <Suspense>
        <CartView featured={featured.slice(0, 4)} />
      </Suspense>
    </Container>
  );
};

export default CartPage;

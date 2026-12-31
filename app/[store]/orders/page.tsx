import { getOrder } from "@/actions/get-order";
import OrderList from "@/components/order-list";
import { RecentOrders } from "@/components/recent-orders";
import { Container } from "@/components/ui/container";
import { Order } from "@/types";
import { requireStore } from "@/lib/store";

export const metadata = {
  title: "Find your order",
};

const OrdersPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ store: string }>;
  searchParams: Promise<{ id?: string }>;
}) => {
  const store = await requireStore((await params).store);
  const id = (await searchParams).id?.trim();
  let order: Order | null = null;
  let failed = false;

  if (id) {
    try {
      order = await getOrder(store.id, id);
      failed = !order;
    } catch (error) {
      console.error("[ORDERS]", error);
      failed = true;
    }
  }

  return (
    <Container>
      <div className="pb-10 pt-12 sm:pt-16">
        <h1 className="h-section">
          <span>Find your order</span>
          <span>Enter the order ID from your confirmation.</span>
        </h1>

        <form method="get" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
          <label htmlFor="order-id" className="sr-only">
            Order ID
          </label>
          <input
            id="order-id"
            name="id"
            defaultValue={id}
            required
            aria-invalid={failed || undefined}
            aria-describedby={failed ? "order-error" : undefined}
            autoComplete="off"
            spellCheck={false}
            placeholder="Order ID"
            className="mono h-11 w-full shrink-0 rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none placeholder:text-dim focus-visible:border-mint focus-visible:ring-2 focus-visible:ring-mint/40 sm:w-auto sm:min-w-0 sm:flex-1"
          />
          <button
            type="submit"
            className="h-11 shrink-0 cursor-pointer rounded-xl border border-mint bg-mint px-6 text-[15px] font-semibold text-on-mint transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Find order
          </button>
        </form>

        {failed && (
          <p id="order-error" role="alert" className="mt-5 text-ink-2">
            We couldn&apos;t find an order with that ID. Check it and try again.
          </p>
        )}

        <RecentOrders />

        {order && (
          <div className="mt-10">
            <OrderList orders={[order]} />
          </div>
        )}
      </div>
    </Container>
  );
};

export default OrdersPage;

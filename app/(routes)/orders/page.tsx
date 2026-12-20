import { getOrders } from "@/actions/get-orders";
import OrderList from "@/components/order-list";
import { Container } from "@/components/ui/container";
import { Order } from "@/types";

export const metadata = {
  title: "Orders",
};

const OrdersPage = async () => {
  let orders: Order[] = [];

  try {
    orders = await getOrders();
  } catch (error) {
    console.error('[ORDERS]', error);
  }

  return (
    <Container>
      <div className="pb-10 pt-12 sm:pt-16">
        <h1 className="h-section">
          <span>Orders</span>
          <span>Each order, paid or unpaid.</span>
        </h1>
        <div className="mt-10">
          <OrderList orders={orders || []} />
        </div>
      </div>
    </Container>
  );
};

export default OrdersPage;

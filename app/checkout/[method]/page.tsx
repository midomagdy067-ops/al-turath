import { notFound } from "next/navigation";
import CheckoutForm from "@/components/CheckoutForm";
import { isPaymentMethodSlug } from "@/lib/checkout";
import { ProductId, products } from "@/lib/products";

function isProductId(value: string | undefined): value is ProductId {
  return value !== undefined && Object.prototype.hasOwnProperty.call(products, value);
}

export default function CheckoutPage({
  params,
  searchParams,
}: {
  params: { method: string };
  searchParams: { product?: string };
}) {
  const productId = isProductId(searchParams.product) ? searchParams.product : undefined;

  if (params.method === "select") {
    return <CheckoutForm method="select" productId={productId} />;
  }

  if (!isPaymentMethodSlug(params.method)) notFound();

  return <CheckoutForm method={params.method} productId={productId} />;
}
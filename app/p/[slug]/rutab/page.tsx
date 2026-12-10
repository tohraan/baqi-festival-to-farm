import { Suspense } from "react";
import { Checkout } from "@/components/Checkout";

export default function Page() {
  return <Suspense><Checkout mode="rutab" /></Suspense>;
}

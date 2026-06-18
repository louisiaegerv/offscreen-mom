"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heading } from "@/components/atoms/Heading";
import { Button } from "@/components/atoms/Button";
import Link from "next/link";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    if (sessionId) {
      fetch(`/api/checkout?session_id=${sessionId}`)
        .then((res) => res.json())
        .then(setOrder)
        .catch(() => {});
    }
  }, [sessionId]);

  return (
    <>
      <Heading as="h1" className="mb-4">Thank you!</Heading>
      <p className="mb-8 text-muted-foreground">
        Your order has been received. Check your email for download instructions.
      </p>
      {order?.downloadUrl && (
        <Link href={order.downloadUrl} target="_blank">
          <Button className="mb-4">Download your printable</Button>
        </Link>
      )}
      <div>
        <Link href="/shop">
          <Button variant="outline">Continue shopping</Button>
        </Link>
      </div>
    </>
  );
}

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 lg:px-8">
      <Suspense fallback={<p>Loading...</p>}>
        <SuccessContent />
      </Suspense>
    </div>
  );
}

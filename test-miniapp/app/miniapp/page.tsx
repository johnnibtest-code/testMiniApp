"use client";

import { useEffect, useState } from "react";

export default function MiniAppPage() {
  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState("");

  async function initialize() {
    try {
      // STEP 1: Read token from header (via API endpoint)
      const initRes = await fetch("/api/init", { cache: "no-store" });
      const initData = await initRes.json();

      if (!initData?.token) {
        console.error("Token missing from /api/init");
        return;
      }

      // Example amount (replace with your dynamic amount)
      const amount = 50;

      // STEP 2: Send payment request
      const payRes = await fetch("/api/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          token: initData.token,
        }),
      });

      const payData = await payRes.json();
      const paymentToken = payData.paymentToken;

      if (!paymentToken) {
        console.error("No paymentToken received");
        setPaymentStatus("Payment token not received");
        return;
      }

      // STEP 3: Send paymentToken back to the Super App
      if (typeof window !== "undefined" && window.myJsChannel?.postMessage) {
        window.myJsChannel.postMessage({ token: paymentToken });
        setPaymentStatus("Payment token sent to NIB SuperApp.");
      } else {
        console.error("NIB Super App channel not found.");
        setPaymentStatus("SuperApp communication not available.");
      }
    } catch (err) {
      console.error("MiniApp initialization failed:", err);
      setPaymentStatus("Error during MiniApp initialization");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    initialize();
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>NIBTERA MiniApp</h1>

      {loading ? (
        <p>Initializing payment...</p>
      ) : (
        <p>{paymentStatus}</p>
      )}
    </main>
  );
}

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { format } from "date-fns";

const NIB_PAYMENT_URL = process.env.NIB_PAYMENT_URL!;
const ACCOUNT_NO = process.env.ACCOUNT_NO!;
const CALLBACK_URL = process.env.CALLBACK_URL!;
const COMPANY_NAME = process.env.COMPANY_NAME!;
const NIB_PAYMENT_KEY = process.env.NIB_PAYMENT_KEY!;

export async function POST(request: NextRequest) {
  const { amount, token } = await request.json();

  const transactionId = crypto.randomUUID();
  const transactionTime = format(new Date(), "yyyyMMddHHmmss");

  const signatureString = [
    `accountNo=${ACCOUNT_NO}`,
    `amount=${amount}`,
    `callBackURL=${CALLBACK_URL}`,
    `companyName=${COMPANY_NAME}`,
    `Key=${NIB_PAYMENT_KEY}`,
    `token=${token}`,
    `transactionId=${transactionId}`,
    `transactionTime=${transactionTime}`,
  ].join("&");

  const signature = crypto
    .createHash("sha256")
    .update(signatureString, "utf8")
    .digest("hex");

  const payload = {
    accountNo: ACCOUNT_NO,
    amount: String(amount),
    callBackURL: CALLBACK_URL,
    companyName: COMPANY_NAME,
    token,
    transactionId,
    transactionTime,
    signature,
  };

  const response = await fetch(NIB_PAYMENT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();
  const paymentToken = result.token;

  return NextResponse.json({
    message: "Payment initiated",
    transactionId,
    paymentToken,
  });
}

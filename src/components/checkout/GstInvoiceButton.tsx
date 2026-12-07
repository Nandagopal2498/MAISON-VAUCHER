"use client";

import React from "react";
import { Printer } from "lucide-react";
import { OrderRecord } from "@/lib/order";
import { formatINR, formatDateIST } from "@/lib/format";
import { LEGAL_ENTITY } from "@/data/salons";

export function GstInvoiceButton({ order }: { order: OrderRecord }) {
  const handlePrintInvoice = () => {
    const taxableValue = Math.round(order.total / 1.18);
    const gstAmount = order.total - taxableValue;
    const cgst = Math.round(gstAmount / 2);
    const sgst = gstAmount - cgst;

    const itemRows = order.items
      .map(
        (item) => `
        <tr>
          <td style="padding:8px 0;border-bottom:1px solid #e5e5e5;">${item.brand} ${item.name}</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5e5e5;text-align:center;">${item.qty}</td>
          <td style="padding:8px 0;border-bottom:1px solid #e5e5e5;text-align:right;">${formatINR(item.price * item.qty)}</td>
        </tr>`
      )
      .join("");

    const win = window.open("", "_blank", "width=820,height=900");
    if (!win) {
      window.print();
      return;
    }

    win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>GST Tax Invoice - ${order.id}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111; padding: 32px; max-width: 760px; margin: 0 auto; }
    h1 { font-size: 20px; margin: 0 0 4px; letter-spacing: 0.08em; }
    .muted { color: #555; font-size: 12px; }
    .box { border: 1px solid #ddd; padding: 14px; margin: 16px 0; font-size: 13px; line-height: 1.5; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; }
    th { text-align: left; border-bottom: 2px solid #111; padding: 8px 0; font-size: 11px; text-transform: uppercase; }
    .totals { margin-top: 16px; margin-left: auto; width: 280px; font-size: 13px; }
    .totals div { display: flex; justify-content: space-between; padding: 4px 0; }
    .grand { border-top: 2px solid #111; margin-top: 6px; padding-top: 8px; font-weight: bold; font-size: 15px; }
  </style>
</head>
<body>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111;padding-bottom:16px;">
    <div>
      <h1>MAISON VAUCHER</h1>
      <div class="muted">${LEGAL_ENTITY.companyName}</div>
      <div class="muted">${LEGAL_ENTITY.registeredOffice}</div>
      <div class="muted">GSTIN: ${LEGAL_ENTITY.gstin} · CIN: ${LEGAL_ENTITY.cin}</div>
    </div>
    <div style="text-align:right;">
      <strong style="font-size:14px;">TAX INVOICE</strong>
      <div class="muted">Invoice / Order ID: ${order.id}</div>
      <div class="muted">Date: ${formatDateIST(order.createdAt)}</div>
    </div>
  </div>

  <div class="box">
    <strong>Billed &amp; Shipped To (Guest Collector):</strong><br/>
    ${order.name}<br/>
    ${order.email} · ${order.phone}
  </div>

  <table>
    <thead>
      <tr>
        <th>Description (HSN 9101 / 9102)</th>
        <th style="text-align:center;">Qty</th>
        <th style="text-align:right;">Amount (INR)</th>
      </tr>
    </thead>
    <tbody>
      ${itemRows}
    </tbody>
  </table>

  <div class="totals">
    <div><span>Taxable Value</span><span>${formatINR(taxableValue)}</span></div>
    <div><span>CGST (9%)</span><span>${formatINR(cgst)}</span></div>
    <div><span>SGST (9%)</span><span>${formatINR(sgst)}</span></div>
    <div><span>Insured Shipping</span><span>${order.shipping === 0 ? "Complimentary" : formatINR(order.shipping)}</span></div>
    <div class="grand"><span>Total (Incl. GST)</span><span>${formatINR(order.total)}</span></div>
  </div>

  <p class="muted" style="margin-top:28px;">This is a computer-generated GST tax invoice. All timepieces are covered by the 5-Year Maison Vaucher Warranty.</p>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
    win.document.close();
  };

  return (
    <button
      type="button"
      onClick={handlePrintInvoice}
      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#C9A24B]/50 bg-[#111111] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C9A24B] transition-colors hover:bg-[#C9A24B]/10"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print / Download GST Invoice
    </button>
  );
}

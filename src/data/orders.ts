import { OrderRecord } from "@/lib/order";

export const mockOrders: OrderRecord[] = [
  {
    id: "MV-2026-84921",
    createdAt: "2026-12-04T08:50:00.000Z", // 04 Dec 2026, 14:20 IST
    name: "Aarav Singhania",
    email: "aarav@domain.in",
    phone: "+91 98201 44510",
    deliveryMethod: "armored",
    items: [
      {
        slug: "calatrava-6119r",
        brand: "Patek Philippe",
        name: "Calatrava 6119R",
        price: 2450000,
        qty: 1,
        image: "/images/watches/calatrava-6119r-1.jpg",
      },
      {
        slug: "seamaster-abyssal",
        brand: "Omega",
        name: "Seamaster Abyssal",
        price: 545000,
        qty: 1,
        image: "/images/watches/seamaster-abyssal-1.jpg",
      },
    ],
    subtotal: 2995000,
    shipping: 0,
    total: 2995000,
    estDelivery: "2026-12-10T06:30:00.000Z",
    paymentType: "card",
    cardLast4: "8891",
    fixedStatus: "IN TRANSIT",
  },
];

export interface TopDonor {
  amount: number;
  /** As the donor wants it shown, and only once they agree. Without it the card says "a kind donor". */
  name?: string;
  /** A picture in public/ with every private detail blacked out. The card shows its lower part. */
  receipt?: string;
}

/** The donors thanked on the homepage and the donate page, in this order. With nobody listed, the card never shows. */
export const topDonors: TopDonor[] = [
  { amount: 1000, receipt: "/media/receipts/3.png" },
  { amount: 700, receipt: "/media/receipts/2.png" },
  { amount: 1000, receipt: "/media/receipts/4.jpg" },
  { amount: 1000, receipt: "/media/receipts/1.png" },
];

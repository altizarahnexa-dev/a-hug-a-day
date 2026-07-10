import { LegalLayout, LH, LT } from "@/components/legal/LegalLayout";

export default function Shipping() {
  return (
    <LegalLayout kicker="Delivery" title="Shipping Policy" updated="July 2026" crumb="Shipping">
      <p>Every ritual is packed by hand in Dhaka and dispatched with quiet care.</p>
      <LH>Domestic</LH>
      <LT>Bangladesh</LT>
      <p>Standard delivery arrives within 3–5 business days. Express delivery within 1–2 business days. Orders above BDT 5,000 ship free.</p>
      <LH>International</LH>
      <LT>Worldwide</LT>
      <p>International orders arrive within 7–14 business days depending on destination. Duties and taxes are calculated at checkout where possible.</p>
      <LH>Studio Pickup</LH>
      <LT>Dhaka</LT>
      <p>You may collect orders from the studio in Gulshan by appointment. Choose Atelier Pickup at checkout.</p>
    </LegalLayout>
  );
}

import { LegalLayout, LH, LT } from "@/components/legal/LegalLayout";

export default function Terms() {
  return (
    <LegalLayout kicker="A quiet agreement" title="Terms of Service" updated="July 2026" crumb="Terms">
      <p>These terms govern your use of ENKINDLE. By ordering, you accept them.</p>
      <LH>Orders</LH>
      <LT>Acceptance</LT>
      <p>An order is accepted only when we confirm dispatch. We may cancel an order at any time before dispatch and refund in full.</p>
      <LH>Pricing</LH>
      <LT>In BDT</LT>
      <p>Prices are shown in BDT and may change. Discounts apply only where offered.</p>
      <LH>Content</LH>
      <LT>The house</LT>
      <p>All imagery, copy, and material on this site is © ENKINDLE. It may be quoted in kind, not copied wholesale.</p>
      <LH>Governing law</LH>
      <LT>Dhaka</LT>
      <p>These terms are governed by the laws of Bangladesh. Disputes are resolved in Dhaka.</p>
    </LegalLayout>
  );
}

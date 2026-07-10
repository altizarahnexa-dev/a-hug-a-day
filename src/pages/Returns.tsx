import { LegalLayout, LH, LT } from "@/components/legal/LegalLayout";

export default function Returns() {
  return (
    <LegalLayout kicker="If a ritual fails" title="Returns" updated="July 2026" crumb="Returns">
      <p>We build candles to be returned to — but if one disappoints, we make it right.</p>
      <LH>Window</LH>
      <LT>Fourteen days</LT>
      <p>Unlit candles may be returned within 14 days of delivery in their original box. Refunds are issued to the original payment method within 5 business days of receipt.</p>
      <LH>A lit candle</LH>
      <LT>The ritual guarantee</LT>
      <p>If a candle fails you — a poor scent throw, an uneven burn — write to hello@enkindle.studio. We will replace or refund it.</p>
      <LH>Exchanges</LH>
      <LT>Freely</LT>
      <p>Exchanges within 14 days are welcome. We cover return shipping for exchanges within Bangladesh.</p>
    </LegalLayout>
  );
}

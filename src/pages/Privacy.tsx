import { LegalLayout, LH, LT } from "@/components/legal/LegalLayout";

export default function Privacy() {
  return (
    <LegalLayout kicker="Kept quietly" title="Privacy Policy" updated="July 2026" crumb="Privacy">
      <p>ENKINDLE respects your privacy the way we respect quiet — as a value, not a feature.</p>
      <LH>What we collect</LH>
      <LT>Only what is needed</LT>
      <p>Your name, delivery address, email, and phone — for the ritual of shipping. Payment is handled by our processors; we never see your card number.</p>
      <LH>What we do</LH>
      <LT>Ship, respond, remember</LT>
      <p>We use your details to fulfil orders, respond to notes, and remember your preferences. We do not sell your data. Ever.</p>
      <LH>Your rights</LH>
      <LT>Access & erasure</LT>
      <p>Write to hello@enkindle.studio to see, correct, or erase your data. We will respond within 14 days.</p>
    </LegalLayout>
  );
}

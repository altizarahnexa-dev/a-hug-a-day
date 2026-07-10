export type Ritual = {
  id: string;
  name: string;
  hour: string;
  invitation: string;
};

export const rituals: Ritual[] = [
  { id: "morning", name: "Morning", hour: "06:40", invitation: "Before the phone. A slower opening." },
  { id: "evening", name: "Evening", hour: "18:15", invitation: "Return home. Change the air." },
  { id: "reading", name: "Reading", hour: "21:00", invitation: "One lamp. One page. One breath." },
  { id: "bath", name: "Bath", hour: "22:20", invitation: "Warm water. Nothing else." },
  { id: "rain", name: "Rain", hour: "—", invitation: "Whenever it arrives. Let it stay." },
  { id: "meditation", name: "Meditation", hour: "05:55", invitation: "Ten minutes of not-doing." },
];

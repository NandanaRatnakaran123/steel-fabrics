import { orderSteps } from "@/lib/content";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

// List, quote sheet, truck: one icon per step, in the order of orderSteps.
const icons = [
  "M7 4h10v3H7zM7 5H5v16h14V5h-2M8 11h8M8 14h8M8 17h5",
  "M6 3h9l4 4v14H6zM15 3v4h4M9 13l2 2 4-4M9 18h7",
  "M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
];

export default function OrderSteps() {
  return (
    <ol className="steps">
      {orderSteps.map((step, i) => (
        <li key={step.name} style={delay(i * 0.2)}>
          <span className="badge" style={delay(i * 2)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]} /></svg>
          </span>
          <h3>{step.name}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

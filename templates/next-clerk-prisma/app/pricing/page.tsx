import Link from "next/link";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for exploring the platform.",
    features: ["5 AI Chats per month", "Standard support", "Basic dashboard"],
    cta: "Start for free",
    href: "/sign-up",
  },
  {
    name: "Pro",
    price: "$19",
    description: "For users who need more power.",
    features: ["Unlimited AI Chats", "Priority support", "Advanced analytics", "Team features"],
    cta: "Upgrade to Pro",
    href: "/sign-up",
  },
];

export default function PricingPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Pricing</h2>
          <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Choose the right plan for you
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-3xl p-8 ring-1 ring-gray-200 xl:p-10"
            >
              <h3 className="text-lg font-semibold leading-8 text-gray-900">{tier.name}</h3>
              <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.price}</span>
                <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
              </p>
              <Link
                href={tier.href}
                className="mt-6 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 text-white bg-blue-600 hover:bg-blue-500 shadow-sm transition"
              >
                {tier.cta}
              </Link>
              <ul className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

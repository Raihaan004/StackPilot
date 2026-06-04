import { UserProfile } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center py-8">
      <UserProfile routing="path" path="/profile" />
    </div>
  );
}

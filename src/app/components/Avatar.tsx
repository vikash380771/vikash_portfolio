import Image from "next/image";
import { profile } from "../data";

// Shows the photo if one is set in data.ts, otherwise clean initials.
export default function Avatar({ size, className = "" }: { size: number; className?: string }) {
  return (
    <span
      className={`grid place-items-center rounded-full overflow-hidden shrink-0 ${className}`}
      style={{ width: size, height: size, background: "linear-gradient(135deg, #6366f1, #4338ca)" }}
    >
      {profile.avatar ? (
        <Image src={profile.avatar} alt={profile.name} width={size} height={size} priority className="w-full h-full object-cover" />
      ) : (
        <span className="display font-bold text-white" style={{ fontSize: size * 0.36 }} aria-label={profile.name}>
          {profile.initials}
        </span>
      )}
    </span>
  );
}

import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-2">
      <div className="relative h-6 w-6">
        <Image
          src="/images/logo-tsisy-com/Icônes/PNG/icone dark.png"
          alt="Logo"
          fill
          className="object-contain dark:hidden"
        />
        <Image
          src="/images/logo-tsisy-com/Icônes/PNG/icone light.png"
          alt="Logo"
          fill
          className="hidden object-contain dark:block"
        />
      </div>
      <span className="font-semibold tracking-tight group-hover:underline">
        {site.name}
      </span>
    </Link>
  );
}


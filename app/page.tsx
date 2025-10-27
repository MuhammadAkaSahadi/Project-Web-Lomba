import { Button } from "@/components/ui/button";
import { DarkModeToggle } from "@/components/common/dark-mode-toggle";
import Image from "next/image";

// Disini kita menggunakan Next.js versi 15.3.5
// Dan Library UI milik "ShadCN"

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen flex-col gap-4">
      <DarkModeToggle></DarkModeToggle>
      <Button type="button" className="hover:scale-105 transition-transform">
        Lets Go!
      </Button>
    </div>
  );
}

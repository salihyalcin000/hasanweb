import type { Metadata } from "next";
import { Masallar } from "@/components/Masallar";

export const metadata: Metadata = {
  title: "Masallar — Elif",
  description: "Sana özel sesli masallar.",
};

export default function MasallarPage() {
  return <Masallar />;
}

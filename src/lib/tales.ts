export type Tale = {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  accent: string;
};

export const tales: Tale[] = [
  {
    id: "kedi",
    title: "Uykucu Kedi Haşerya",
    subtitle: "Gözleri kapalı ama rüyaları açık bir kedi.",
    src: "/masallar/uykucu-kedi.m4a",
    accent: "#d4a574",
  },
  {
    id: "ejderha",
    title: "Yemek Seçen Ejderha",
    subtitle: "Alevleri güçlü, damak tadı daha da seçici.",
    src: "/masallar/ejderha.m4a",
    accent: "#e07a5f",
  },
  {
    id: "aslan",
    title: "Kükremeden Önce Düşünen Aslan",
    subtitle: "Güçlü olmak bazen sessiz kalabilmektir.",
    src: "/masallar/aslan.m4a",
    accent: "#c9a227",
  },
  {
    id: "dikenler",
    title: "Gülümseten Dikenler",
    subtitle: "Bazı dikenler de gül gibi güler.",
    src: "/masallar/dikenler.m4a",
    accent: "#9bb7a0",
  },
];

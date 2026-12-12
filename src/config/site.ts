/** Sitenin genel ayarları — gerçek bilgilerle güncelleyin. */
export const siteConfig = {
  name: "HSD Düzce",
  fullName: "Huawei Student Developers Düzce",
  university: "Düzce Üniversitesi",
  description:
    "Huawei Student Developers Düzce Üniversitesi topluluğu: etkinlikler, Teknofest takımları ve Huawei ICT Competition.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hsd.duzce@example.com", // TODO: gerçek e-posta
  joinUrl: "https://forms.gle/ornek", // TODO: üyelik formu
  socials: {
    instagram: "https://instagram.com/hsdduzce",
    linkedin: "https://linkedin.com/in/hsdduzce",
    medium: "https://medium.com/", // TODO
    youtube: "https://youtube.com/", // TODO
  },
};

export const mainNav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/etkinlikler", label: "Etkinlikler" },
  { href: "/teknofest", label: "Teknofest Takımları", dropdown: true },
  { href: "/ict-competition", label: "ICT Competition" },
  { href: "/bizi-taniyin", label: "Bizi Tanıyın" },
] as const;

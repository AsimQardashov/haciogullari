import type { ProductImageCategory } from "@/types/image";

export const navigationItems = [
  { label: "Kateqoriyalar", href: "#categories" },
  { label: "Kolleksiyalar", href: "#collections" },
  { label: "İstehsal", href: "#about" },
  { label: "Qalereya", href: "#gallery" },
  { label: "Bizə Yazın", href: "#write-us" },
  { label: "Əlaqə", href: "#contact" },
] as const;

export const heroContent = {
  eyebrow: "Fərdi ölçüdə premium mebel istehsalı",
  headingLines: ["Məkanınız üçün", "zövqlü və premium interyer"],
  description:
    "Hacıoğulları Mebel Fabriki yaşayış və iş məkanları üçün ölçüyə uyğun, uzunömürlü və peşəkar quraşdırılan mebel həlləri hazırlayır.",
  primaryAction: { label: "Layihəyə başla", href: "#contact" },
  secondaryAction: { label: "Kateqoriyalara bax", href: "#categories" },
} as const;

export type CategoryContent = Readonly<{
  category: ProductImageCategory;
  title: string;
  description: string;
}>;

export type CollectionContent = Readonly<{
  category: ProductImageCategory;
  imageIndex: number;
  title: string;
  material: string;
  description: string;
}>;

export type AdvantageContent = Readonly<{
  id: "quality" | "experience" | "custom" | "delivery" | "installation" | "design";
  title: string;
  description: string;
}>;

export type StatisticContent = Readonly<{
  label: string;
  value: number;
  suffix?: string;
}>;

export type ContactContent = Readonly<{
  id: "phone" | "whatsapp" | "instagram" | "facebook" | "address";
  label: string;
  value: string;
  href?: string;
  newTab?: boolean;
}>;

export type SocialContent = Readonly<{
  id: "instagram" | "facebook" | "website";
  label: string;
  href?: string;
}>;

export const categoriesSectionContent = {
  eyebrow: "İstehsal istiqamətləri",
  title: "Hər məkan üçün ölçüyə uyğun mebel həlləri",
  description:
    "Yaşayış sahəsinin xarakterinə uyğun seçilən material, forma və detallar uzunömürlü nəticə üçün birlikdə düşünülür.",
} as const;

export const categoryItems: CategoryContent[] = [
  {
    category: "living-room",
    title: "Qonaq otağı",
    description: "Sakit rənglər, təmiz xətlər və gündəlik istifadə üçün davamlı konstruksiya.",
  },
  {
    category: "bedroom",
    title: "Yataq otağı",
    description: "İstirahət məkanı üçün isti fakturalar, dəqiq ölçü və balanslı saxlama həlləri.",
  },
  {
    category: "kitchen",
    title: "Mətbəx",
    description: "Funksional planlama, keyfiyyətli furnitura və təmiz işlənmiş səthlər.",
  },
  {
    category: "dining",
    title: "Yemək otağı",
    description: "Ailə və qonaq görüşləri üçün zərif masa, oturacaq və saxlama kompozisiyaları.",
  },
  {
    category: "chair",
    title: "Stullar",
    description: "Rahat oturuş, incə siluet və interyerə uyğun material seçimi.",
  },
  {
    category: "sofa",
    title: "Divanlar",
    description: "Yumşaq formalar, düzgün proporsiya və uzun müddət formasını saxlayan konstruksiya.",
  },
];

export const collectionsSectionContent = {
  eyebrow: "Seçilmiş işlər",
  title: "Müasir evlər üçün sakit və funksional kolleksiyalar",
  description:
    "Hər kolleksiya material hissi, gündəlik rahatlıq və məkanın ölçüsünə uyğun hazırlanma prinsipi ilə seçilir.",
} as const;

export const collectionItems: CollectionContent[] = [
  {
    category: "sofa",
    imageIndex: 1,
    title: "Luna divan kompozisiyası",
    material: "Tekstil, ağac karkas, fərdi ölçü",
    description: "Yumşaq keçidli forması ilə geniş qonaq otaqlarında sakit mərkəz yaradır.",
  },
  {
    category: "kitchen",
    imageIndex: 2,
    title: "Linea mətbəx sistemi",
    material: "MDF, mat boya, premium furnitura",
    description: "Saxlama, iş sahəsi və vizual təmizlik eyni kompozisiyada həll olunur.",
  },
  {
    category: "bedroom",
    imageIndex: 1,
    title: "Sereno yataq otağı",
    material: "Təbii tekstura, yumşaq panel, inteqrə işıq",
    description: "İsti material seçimi və ölçülü panellər istirahət zonasını daha sakit göstərir.",
  },
];

export const aboutSectionContent = {
  eyebrow: "Fabrika haqqında",
  title: "Detalın dəyərini bilən istehsal yanaşması",
  description:
    "Hacıoğulları Mebel Fabriki fərdi sifarişləri ölçü, material və istifadə vərdişlərinə görə hazırlayır. Məqsəd sadəcə gözəl görünən mebel deyil, uzun illər rahat istifadə olunan tamamlanmış interyer hissi yaratmaqdır.",
  paragraphs: [
    "Layihələrdə planlama, material seçimi, istehsal və quraşdırma eyni diqqətlə idarə olunur. Hər mərhələdə təmiz ölçü, düzgün proporsiya və sakit vizual dil əsas götürülür.",
    "Komanda müasir istehsal imkanlarını ustalıq təcrübəsi ilə birləşdirərək evlər, villalar və iş məkanları üçün ölçüyə uyğun mebel həlləri təqdim edir.",
  ],
  details: ["Fərdi ölçü", "Material seçimi", "Peşəkar quraşdırma"],
} as const;

export const advantagesSectionContent = {
  eyebrow: "Üstünlüklər",
  title: "Etibar yaradan xidmət, keyfiyyətli nəticə",
  description:
    "Hər sifariş dizayn qərarından quraşdırmaya qədər aydın proseslə idarə olunur ki, nəticə həm estetik, həm də praktik olsun.",
} as const;

export const advantageItems: AdvantageContent[] = [
  {
    id: "quality",
    title: "Keyfiyyət",
    description: "Material, furnitura və işlənmə səviyyəsi uzunömürlü istifadə üçün diqqətlə seçilir.",
  },
  {
    id: "experience",
    title: "Təcrübə",
    description: "Fərqli ölçülü məkanlarda işlənmiş layihələr planlama qərarlarını daha dəqiq edir.",
  },
  {
    id: "custom",
    title: "Fərdi istehsal",
    description: "Hər mebel ölçü, istifadə ehtiyacı və interyer ritminə uyğun hazırlanır.",
  },
  {
    id: "delivery",
    title: "Çatdırılma",
    description: "Hazır məhsullar məkanın vəziyyəti və quraşdırma planı nəzərə alınaraq çatdırılır.",
  },
  {
    id: "installation",
    title: "Quraşdırma",
    description: "Montaj mərhələsi təmiz, səliqəli və məhsulun texniki tələbinə uyğun icra olunur.",
  },
  {
    id: "design",
    title: "Müasir dizayn",
    description: "Forma, rəng və detal seçimləri zamansız görünüş və gündəlik rahatlığı balanslaşdırır.",
  },
];

export const gallerySectionContent = {
  eyebrow: "Qalereya",
  title: "Hazırlanmış məkanlardan seçilmiş görüntülər",
  description:
    "Mebel həllərinin real interyerlərdə necə oturduğunu göstərən qonaq otağı, yataq otağı, mətbəx, yemək sahəsi, stul və divan nümunələri.",
} as const;

export const statisticsSectionContent = {
  eyebrow: "Nəticələr",
  title: "Təcrübə rəqəmlərdə də görünür",
  description:
    "Hər layihə ölçü, material, istehsal və quraşdırma intizamının bir hissəsidir. Rəqəmlər bu prosesin davamlılığını göstərir.",
} as const;

export const statisticItems: StatisticContent[] = [
  { label: "İllik təcrübə", value: 12, suffix: "+" },
  { label: "Tamamlanmış layihə", value: 480, suffix: "+" },
  { label: "Məmnun müştəri", value: 420, suffix: "+" },
  { label: "Məmnuniyyət", value: 98, suffix: "%" },
];

export const ctaSectionContent = {
  eyebrow: "Fərdi layihə",
  title: "Məkanınıza uyğun mebel həllini birlikdə planlayaq",
  description:
    "Ölçü, material, rəng və quraşdırma mərhələləri əvvəlcədən dəqiqləşdirilir ki, nəticə məkanınıza sakit və tamamlanmış görünüş versin.",
  primaryAction: { label: "Əlaqə saxla", href: "#contact" },
  secondaryAction: { label: "Qalereyaya bax", href: "#gallery" },
} as const;

export const contactSectionContent = {
  eyebrow: "Əlaqə",
  title: "Layihənizi ölçü və material seçimi ilə başlayaq",
  description:
    "Mebel sifarişi üçün məkan ölçüləri, istədiyiniz üslub və material seçimi barədə qısa məlumat göndərin. Komanda uyğun istehsal yanaşmasını sizinlə dəqiqləşdirəcək.",
  mapTitle: "Google Maps",
  mapDescription: "4b Əbdüləzəl Dəmirçizadə küçəsi, Bakı, Azərbaycan",
} as const;

export const contactItems: ContactContent[] = [
  {
    id: "phone",
    label: "Telefon",
    value: "077 444 04 55",
    href: "tel:+994774440455",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "WhatsApp ilə yazın",
    href: "https://wa.me/994774440455",
    newTab: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@haciogullari_mebel_fabriki",
    href: "https://www.instagram.com/haciogullari_mebel_fabriki/",
    newTab: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    value: "Hacıoğulları MF",
    href: "https://www.facebook.com/haciogullarimf/",
    newTab: true,
  },
  {
    id: "address",
    label: "Ünvan",
    value: "4b Əbdüləzəl Dəmirçizadə küçəsi, Bakı, Azərbaycan",
    href: "https://www.google.com/maps/search/?api=1&query=4b%20%C6%8Fbd%C3%BCl%C9%99z%C9%99l%20D%C9%99mir%C3%A7izad%C9%99%20k%C3%BC%C3%A7%C9%99si%2C%20Bak%C4%B1%2C%20Az%C9%99rbaycan",
    newTab: true,
  },
];

export const socialItems: SocialContent[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/haciogullari_mebel_fabriki/",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/haciogullarimf/",
  },
  {
    id: "website",
    label: "haciogullari.az",
    href: "https://haciogullari.az",
  },
];

export const footerContent = {
  description:
    "Fərdi ölçüdə premium mebel istehsalı, müasir interyer həlləri və peşəkar quraşdırma xidməti.",
  copyright: "Bütün hüquqlar qorunur.",
  demoNotice: "Bu sayt Hacıoğulları Mebel Fabriki üçün hazırlanmış demo konseptidir. Rəsmi şirkət saytı deyil.",
} as const;

export const contactFormContent = {
  eyebrow: "Bizə Yazın",
  title: "Sifarişiniz barədə qısa məlumat göndərin",
  description:
    "Adınızı, əlaqə nömrənizi və layihə haqqında ilkin qeydlərinizi yazın. Forma hazırda demo rejimindədir, göndərilən məlumat serverə ötürülmür.",
  successTitle: "Mesajınız hazırdır",
  successDescription: "Demo rejimində forma təmizləndi. Real inteqrasiya zamanı bu məlumatlar komandaya yönləndiriləcək.",
} as const;
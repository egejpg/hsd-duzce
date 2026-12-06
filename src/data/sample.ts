/**
 * ÖRNEK VERİ
 * Supabase bağlanmadan önce sitenin dolu görünmesi için kullanılır.
 * Aynı veriler `npm run seed:sql` ile supabase/seed.sql dosyasına aktarılır.
 */
import type {
  BoardMember,
  EventItem,
  SiteStat,
  TeamMember,
  TeamStage,
  TeamWithMembers,
} from "../lib/types";

export const DEFAULT_STAGES = [
  "Başvuru",
  "Ön Tasarım Raporu",
  "Kritik Tasarım Raporu",
  "Finale Kalma",
  "Final",
  "Derece",
];

const t = (n: number) => `00000000-0000-4000-a000-${String(n).padStart(12, "0")}`;
const e = (n: number) => `00000000-0000-4000-b000-${String(n).padStart(12, "0")}`;
/** Alt kayıtlar için deterministik UUID: takım no + sıra no */
const sub = (letter: string, teamId: string, i: number) =>
  `00000000-0000-4000-${letter}000-${teamId.slice(-6)}${String(i + 1).padStart(6, "0")}`;

export const sampleEvents: EventItem[] = [
  {
    id: e(1),
    slug: "ict-competition-bilgilendirme",
    title: "Huawei ICT Competition 2026–2027 Bilgilendirme Toplantısı",
    category: "Bilgilendirme",
    summary:
      "Yarışmanın kategorileri, takvimi ve hazırlık süreci hakkında her şey. Geçen yılın finalistleri deneyimlerini paylaşıyor.",
    description:
      "Huawei ICT Competition, dünya çapında 2.000'den fazla üniversiteden öğrencinin katıldığı büyük bir bilişim yarışmasıdır.\n\nBu toplantıda Network, Cloud ve Computing kategorilerini tanıtacak, sınav takvimini ve çalışma kaynaklarını paylaşacağız. Geçen dönem ulusal finale kalan üyelerimiz de hazırlık sürecini anlatacak.\n\nKatılım ücretsizdir, tüm bölümlerden öğrenciler davetlidir.",
    starts_at: "2026-12-10T14:00:00+03:00",
    ends_at: "2026-12-10T16:00:00+03:00",
    location: "Düzce Üniversitesi Mühendislik Fakültesi, Konferans Salonu",
    cover_url: null,
    registration_url: "https://forms.gle/ornek",
    is_featured: true,
    is_published: true,
  },
  {
    id: e(2),
    slug: "harmonyos-uygulama-gelistirme-atolyesi",
    title: "HarmonyOS ile Uygulama Geliştirmeye Giriş",
    category: "Atölye",
    summary:
      "ArkTS ve DevEco Studio ile sıfırdan ilk HarmonyOS uygulamanı geliştir. Bilgisayarını getirmeyi unutma!",
    description:
      "Uygulamalı bu atölyede DevEco Studio kurulumundan başlayarak ArkTS ile basit bir uygulama geliştireceğiz.\n\nGereksinimler: Kişisel bilgisayar, temel programlama bilgisi.\n\nKontenjan 40 kişiyle sınırlıdır.",
    starts_at: "2026-12-17T13:30:00+03:00",
    ends_at: "2026-12-17T17:00:00+03:00",
    location: "Bilgisayar Mühendisliği Lab-3",
    cover_url: null,
    registration_url: "https://forms.gle/ornek",
    is_featured: true,
    is_published: true,
  },
  {
    id: e(3),
    slug: "huawei-cloud-yapay-zeka-atolyesi",
    title: "Yapay Zeka ve Bulut: Huawei Cloud Atölyesi",
    category: "Atölye",
    summary:
      "ModelArts ile model eğitimi, bulutta dağıtım ve gerçek bir proje üzerinden uçtan uca yapay zeka süreci.",
    description:
      "Huawei Cloud ModelArts platformunda veri hazırlama, model eğitimi ve dağıtımı adımlarını uygulamalı olarak işleyeceğiz.\n\nAtölye sonunda katılımcılara katılım sertifikası verilecektir.",
    starts_at: "2027-01-08T10:00:00+03:00",
    ends_at: "2027-01-08T15:00:00+03:00",
    location: "Teknoloji Fakültesi, Amfi 2",
    cover_url: null,
    registration_url: null,
    is_featured: true,
    is_published: true,
  },
  {
    id: e(4),
    slug: "teknofest-takim-tanisma-gunu",
    title: "Teknofest Takım Tanışma Günü",
    category: "Buluşma",
    summary:
      "Takım arayanlarla üye arayan takımları bir araya getirdik. 5 takım yeni üyeleriyle tanıştı.",
    description:
      "Teknofest 2027 dönemi için takım kurmak ya da bir takıma katılmak isteyen öğrencileri buluşturduk. Takım kaptanları projelerini tanıttı, katılımcılar ilgi alanlarına göre takımlarla eşleşti.",
    starts_at: "2026-11-12T15:00:00+03:00",
    ends_at: "2026-11-12T18:00:00+03:00",
    location: "Kampüs Kültür Merkezi",
    cover_url: null,
    registration_url: null,
    is_featured: false,
    is_published: true,
  },
  {
    id: e(5),
    slug: "kariyer-sohbetleri-huawei-muhendisleri",
    title: "Kariyer Sohbetleri: Huawei Mühendisleriyle",
    category: "Söyleşi",
    summary:
      "Huawei Türkiye Ar-Ge'den mühendisler, sektöre giriş ve staj süreçleri hakkındaki soruları yanıtladı.",
    description:
      "Huawei Türkiye Ar-Ge Merkezi'nden konuklarımızla yazılım ve ağ teknolojilerinde kariyer, staj başvuruları ve mülakat süreçleri üzerine samimi bir sohbet gerçekleştirdik.",
    starts_at: "2026-10-22T14:00:00+03:00",
    ends_at: "2026-10-22T16:00:00+03:00",
    location: "Online (Zoom)",
    cover_url: null,
    registration_url: null,
    is_featured: false,
    is_published: true,
  },
];

const members = (teamId: string, list: [string, string][]): TeamMember[] =>
  list.map(([full_name, role], i) => ({
    id: sub("e", teamId, i),
    team_id: teamId,
    full_name,
    role,
    linkedin_url: null,
    sort_order: i,
  }));

export const sampleTeams: TeamWithMembers[] = [
  {
    id: t(1),
    slug: "otonom-81",
    name: "Otonom 81",
    category: "Robotaksi-Binek Otonom Araç",
    summary: "Kampüs içinde güvenli şekilde ilerleyebilen tam otonom bir binek araç geliştiriyoruz.",
    description:
      "Otonom 81, şerit takibi, trafik işareti tanıma ve engel algılama yeteneklerine sahip otonom bir araç geliştiriyor. Yazılım tarafında ROS 2 ve derin öğrenme tabanlı algılama modelleri kullanıyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Dr. Öğr. Üyesi Mehmet Kaya",
    is_published: true,
    sort_order: 0,
    team_members: members(t(1), [
      ["Emre Demir", "Takım Kaptanı"],
      ["Zeynep Aksoy", "Yazılım"],
      ["Burak Çelik", "Elektronik"],
      ["Elif Şahin", "Mekanik"],
    ]),
  },
  {
    id: t(2),
    slug: "kuzgun-iha",
    name: "Kuzgun İHA",
    category: "Uluslararası İnsansız Hava Aracı",
    summary: "Otonom görev yapabilen sabit kanatlı bir insansız hava aracı tasarlıyoruz.",
    description:
      "Kuzgun İHA, otonom kalkış-iniş ve görüntü işleme tabanlı hedef tespiti yapabilen sabit kanatlı bir İHA geliştiriyor.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Doç. Dr. Ayşe Yıldız",
    is_published: true,
    sort_order: 1,
    team_members: members(t(2), [
      ["Can Arslan", "Takım Kaptanı"],
      ["Selin Koç", "Aviyonik"],
      ["Mert Öztürk", "Görüntü İşleme"],
    ]),
  },
  {
    id: t(3),
    slug: "neuramed",
    name: "NeuraMed",
    category: "Sağlıkta Yapay Zeka",
    summary: "Göğüs röntgenlerinden erken teşhis yapan bir yapay zeka modeli eğitiyoruz.",
    description:
      "NeuraMed, açık veri setleri üzerinde eğittiği derin öğrenme modelleriyle göğüs röntgenlerinden hastalık tespiti yapan, hekimlere karar desteği sunan bir sistem geliştiriyor.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Prof. Dr. Ali Vural",
    is_published: true,
    sort_order: 2,
    team_members: members(t(3), [
      ["Deniz Yalçın", "Takım Kaptanı"],
      ["İrem Aydın", "Veri Bilimi"],
      ["Kaan Polat", "Yazılım"],
    ]),
  },
  {
    id: t(4),
    slug: "lingua-tr",
    name: "Lingua TR",
    category: "Türkçe Doğal Dil İşleme",
    summary: "Türkçe metinlerde duygu ve niyet analizi yapan bir dil modeli geliştiriyoruz.",
    description:
      "Lingua TR, Türkçe müşteri yorumlarında duygu ve niyet analizini yüksek doğrulukla yapan, hafif ve hızlı bir dil modeli üzerinde çalışıyor.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Dr. Öğr. Üyesi Fatma Erdem",
    is_published: true,
    sort_order: 3,
    team_members: members(t(4), [
      ["Ahmet Kurt", "Takım Kaptanı"],
      ["Buse Tekin", "NLP"],
    ]),
  },
  {
    id: t(5),
    slug: "siber-kalkan",
    name: "Siber Kalkan",
    category: "Siber Güvenlik",
    summary: "Ağ trafiğindeki anormallikleri gerçek zamanlı tespit eden bir sistem kuruyoruz.",
    description:
      "Siber Kalkan, makine öğrenmesi ile ağ trafiğindeki saldırı girişimlerini gerçek zamanlı tespit eden ve raporlayan bir saldırı tespit sistemi geliştiriyor.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 4,
    team_members: members(t(5), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Ağ Güvenliği"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
];

const stages = (
  teamId: string,
  statuses: TeamStage["status"][],
  dates: (string | null)[] = [],
  notes: Record<number, string> = {},
): TeamStage[] =>
  DEFAULT_STAGES.map((title, i) => ({
    id: sub("f", teamId, i),
    team_id: teamId,
    title,
    sort_order: i,
    status: statuses[i] ?? "not_started",
    due_date: dates[i] ?? null,
    note: notes[i] ?? null,
    updated_at: "2026-12-01T12:00:00+03:00",
  }));

const dates = ["2026-11-30", "2027-01-15", "2027-04-10", "2027-06-01", "2027-08-25", null];

export const sampleStages: TeamStage[] = [
  ...stages(t(1), ["passed", "in_progress"], dates, { 1: "Rapor taslağı %70 tamamlandı." }),
  ...stages(t(2), ["passed", "passed", "in_progress"], dates, { 2: "Simülasyon testleri sürüyor." }),
  ...stages(t(3), ["passed", "in_progress"], dates),
  ...stages(t(4), ["passed"], dates),
  ...stages(t(5), ["passed", "failed"], dates, { 1: "Rapor aşamasında elendik, gelecek yıl tekrar!" }),
];

export const sampleBoard: BoardMember[] = [
  ["Ece Yılmaz", "Kulüp Başkanı"],
  ["Barış Aydemir", "Başkan Yardımcısı"],
  ["Nisa Karaca", "Teknik Lider"],
  ["Onur Esen", "Etkinlik Koordinatörü"],
  ["Gizem Uçar", "ICT Competition Koordinatörü"],
  ["Tolga Bayram", "Sosyal Medya Sorumlusu"],
].map(([full_name, title], i) => ({
  id: `00000000-0000-4000-c000-${String(i + 1).padStart(12, "0")}`,
  full_name,
  title,
  photo_url: null,
  linkedin_url: null,
  sort_order: i,
}));

export const sampleStats: SiteStat[] = [
  ["Aktif Üye", 250, "+"],
  ["Etkinlik", 40, "+"],
  ["Teknofest Takımı", 5, ""],
  ["ICT Finalisti", 3, ""],
].map(([label, value, suffix], i) => ({
  id: `00000000-0000-4000-d000-${String(i + 1).padStart(12, "0")}`,
  label: label as string,
  value: value as number,
  suffix: suffix as string,
  sort_order: i,
}));

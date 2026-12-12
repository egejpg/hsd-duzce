/**
 * ÖRNEK VERİ
 * Supabase bağlanmadan önce sitenin dolu görünmesi için kullanılır.
 * Aynı veriler `npm run seed:sql` ile supabase/seed.sql dosyasına aktarılır.
 */
import type {
  BoardMember,
  EventItem,
  SiteStat,
  StageUpdate,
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
    is_captain: role === "Takım Kaptanı",
    sort_order: i,
  }));

export const sampleTeams: TeamWithMembers[] = [
  {
    id: t(1),
    slug: "saglikta-yapay-zeka-1",
    name: "Sağlıkta Yapay Zeka 1",
    category: "Sağlıkta Yapay Zeka",
    summary: "Beyin BT görüntülerinden inme bulgularını tespit eden bir yapay zeka modeli geliştiriyoruz.",
    description:
      "Acil serviste hekimlere zaman kazandırmak için beyin BT kesitlerinde iskemik ve hemorajik inme bulgularını işaretleyen bir derin öğrenme modeli üzerinde çalışıyoruz. Modeli açık veri setleriyle eğitiyor, sonuçları işaretli bölgeler ve güven skorlarıyla gösteren bir arayüz hazırlıyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Dr. Öğr. Üyesi İbrahim Yücedağ",
    is_published: true,
    sort_order: 0,
    team_members: members(t(1), [
      ["Çağatay Utku Çamyar", "Takım Kaptanı"],
      ["Serkan Ertürk", "Yazılım"],
      ["Ahmet Fatih Bezal", "Yazılım"],
      ["Doğan Aslan", "Yazılım"],
      ["Ahmet Selim Osman", "Yazılım"],
    ]),
  },
  {
    id: t(2),
    slug: "saglikta-yapay-zeka-2",
    name: "Sağlıkta Yapay Zeka 2",
    category: "Sağlıkta Yapay Zeka",
    summary: "Retina fotoğraflarından diyabetik retinopatiyi erken evrede yakalayan bir sistem geliştiriyoruz.",
    description:
      "Göz dibi fotoğraflarını analiz ederek diyabetik retinopatinin evresini belirleyen bir görüntü sınıflandırma modeli eğitiyoruz. Hedefimiz, göz doktoruna erişimin sınırlı olduğu yerlerde taramayı hızlandıran ve şüpheli vakaları önceliklendiren bir karar destek aracı ortaya koymak.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Doç. Dr. Ayşe Yıldız",
    is_published: true,
    sort_order: 1,
    team_members: members(t(2), [
      ["Onur Koca", "Takım Kaptanı"],
      ["Selin Koç", "Model Geliştirme"],
      ["Mert Öztürk", "Görüntü İşleme"],
    ]),
  },
  {
    id: t(3),
    slug: "pardus-hata-yakalama",
    name: "Pardus Hata Yakalama",
    category: "Pardus Hata Yakalama ve Öneri Takımı",
    summary: "Pardus'ta karşılaştığımız hataları raporluyor, çözüm ve iyileştirme önerileri geliştiriyoruz.",
    description:
      "Pardus'un güncel sürümünü farklı donanımlarda ve günlük kullanım senaryolarında test ediyoruz. Bulduğumuz hataları yeniden üretilebilir adımlarla raporluyor, kullanılabilirliği artıracak önerileri ve mümkün olanlar için yamaları hazırlıyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Prof. Dr. Ali Vural",
    is_published: true,
    sort_order: 2,
    team_members: members(t(3), [
      ["Deniz Yalçın", "Takım Kaptanı"],
      ["İrem Aydın", "Test ve Raporlama"],
      ["Kaan Polat", "Yazılım"],
    ]),
  },
  {
    id: t(4),
    slug: "tarim-teknolojileri",
    name: "Tarım Teknolojileri",
    category: "Tarım Teknolojileri Takımı",
    summary: "Toprak ve hava verisine göre sulama zamanını öneren akıllı bir sulama sistemi kuruyoruz.",
    description:
      "Bahçeye yerleştirdiğimiz düşük maliyetli sensörlerle toprak nemi, sıcaklık ve yağış verisini topluyor; bu veriyi hava tahminleriyle birleştirerek hangi parselin ne zaman ve ne kadar sulanması gerektiğini öneren bir sistem geliştiriyoruz. İlk hedefimiz Düzce'deki fındık bahçelerinde su kullanımını azaltmak.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: "Dr. Öğr. Üyesi Fatma Erdem",
    is_published: true,
    sort_order: 3,
    team_members: members(t(4), [
      ["Ahmet Kurt", "Takım Kaptanı"],
      ["Buse Tekin", "Gömülü Sistemler"],
    ]),
  },
  {
    id: t(5),
    slug: "blockchain",
    name: "Blockchain",
    category: "Blockchain Takımı",
    summary: "Diploma ve sertifikaların doğrulanması için blokzincir tabanlı bir sistem geliştiriyoruz.",
    description:
      "Diploma, transkript ve sertifika gibi belgelerin özetlerini blokzincire kaydederek kurumların bu belgeleri aracı olmadan ve saniyeler içinde doğrulayabileceği bir sistem kuruyoruz. Akıllı sözleşmeleri Solidity ile yazıyor, doğrulama için sade bir web arayüzü hazırlıyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 4,
    team_members: members(t(5), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Akıllı Sözleşmeler"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
  {
    id: t(6),
    slug: "cip-tasarimi-1",
    name: "Çip Tasarımı 1",
    category: "Çip Tasarımı Takımı",
    summary: "RISC-V tabanlı, düşük güç tüketimli bir işlemci çekirdeği tasarlıyoruz.",
    description:
      "RV32I komut setini destekleyen, beş aşamalı boru hattına sahip bir işlemci çekirdeğini Verilog ile tasarlıyoruz. Tasarımı simülasyonda ve FPGA üzerinde doğruluyor, ardından açık kaynak araçlarla fiziksel serim aşamasına taşımayı hedefliyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 5,
    team_members: members(t(6), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "RTL Tasarım"],
      ["Yusuf Doğan", "Doğrulama"],
    ]),
  },
  {
    id: t(7),
    slug: "cip-tasarimi-2",
    name: "Çip Tasarımı 2",
    category: "Çip Tasarımı Takımı",
    summary: "Uç cihazlarda yapay zeka çıkarımını hızlandıran bir donanım hızlandırıcı tasarlıyoruz.",
    description:
      "Küçük sinir ağlarındaki matris çarpımlarını hızlandıran, sistolik dizi tabanlı bir hızlandırıcı tasarlıyoruz. Tasarımı FPGA üzerinde bir görüntü sınıflandırma modeliyle test ediyor, hız ve güç tüketimini bir mikrodenetleyiciyle karşılaştırıyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 6,
    team_members: members(t(7), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Donanım Tasarımı"],
      ["Yusuf Doğan", "FPGA Doğrulama"],
    ]),
  },
  {
    id: t(8),
    slug: "lojistik-optimizasyonu",
    name: "Lojistik Optimizasyonu",
    category: "Yapay Zeka Destekli Lojistik Anahat Optimizasyonu Takımı",
    summary: "Teslimat araçları için en verimli rotayı ve yükleme planını çıkaran bir sistem geliştiriyoruz.",
    description:
      "Talep tahmini, araç kapasitesi ve teslimat zaman aralıklarını birlikte ele alarak araç rotalama problemini çözen bir sistem üzerinde çalışıyoruz. Pekiştirmeli öğrenmeyi klasik sezgisel yöntemlerle birleştiriyor, sonuçları gerçek trafik verisiyle test ediyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 7,
    team_members: members(t(8), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Optimizasyon"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
  {
    id: t(9),
    slug: "havacilikta-yapay-zeka",
    name: "Havacılıkta Yapay Zeka",
    category: "Havacılıkta Yapay Zeka Takımı",
    summary: "Uçak motoru sensör verilerinden arızayı önceden tahmin eden bir model geliştiriyoruz.",
    description:
      "Motor sensörlerinden gelen sıcaklık, basınç ve titreşim verilerini kullanarak bileşenlerin kalan kullanım ömrünü tahmin eden bir model eğitiyoruz. Amacımız bakımın arıza olduktan sonra değil, arıza olmadan önce planlanabilmesi.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 8,
    team_members: members(t(9), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Veri Bilimi"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
  {
    id: t(10),
    slug: "sifir-atik",
    name: "Sıfır Atık",
    category: "Sıfır Atık & Döngüsel Ekonomi Takımı",
    summary: "Atıkları görüntüden tanıyıp doğru geri dönüşüm kutusuna yönlendiren bir sistem kuruyoruz.",
    description:
      "Kampüsteki atık noktalarına yerleştirilecek kamera destekli bir sistemle plastik, kâğıt, cam ve metal atıkları ayırt ediyoruz. Toplanan verilerle hangi noktada ne kadar ve ne tür atık çıktığını gösteren bir panel hazırlıyor, geri kazanım oranını artırmayı hedefliyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 9,
    team_members: members(t(10), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Görüntü İşleme"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
  {
    id: t(11),
    slug: "dil-ajanlari",
    name: "Dil Ajanları",
    category: "Yapay Zeka Dil Ajanları Takımı",
    summary: "Öğrencilere üniversite işlemlerinde yardımcı olan Türkçe bir yapay zeka ajanı geliştiriyoruz.",
    description:
      "Ders kaydı, sınav takvimi ve yönetmelikler gibi konulardaki soruları resmi kaynaklara dayanarak yanıtlayan, gerektiğinde işlem adımlarını kullanıcıyla birlikte yürüten bir dil ajanı üzerinde çalışıyoruz. Yanıtların kaynağını göstermesine ve uydurma bilgi üretmemesine özellikle önem veriyoruz.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 10,
    team_members: members(t(11), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Dil Modelleri"],
      ["Yusuf Doğan", "Yazılım"],
    ]),
  },
  {
    id: t(12),
    slug: "finansal-teknolojiler",
    name: "Finansal Teknolojiler",
    category: "Finansal Teknolojiler Takımı",
    summary: "Gençlerin harcamalarını takip edip bütçe hedefi koymasını kolaylaştıran bir finans asistanı geliştiriyoruz.",
    description:
      "Banka hareketlerini otomatik olarak kategorilere ayıran, harcama alışkanlıklarını özetleyen ve kişiye uygun tasarruf önerileri sunan bir mobil uygulama üzerinde çalışıyoruz. Şüpheli işlemleri fark edip kullanıcıyı uyaran bir dolandırıcılık tespit modülü de projenin parçası.",
    logo_url: null,
    photo_url: null,
    season: "2027",
    advisor: null,
    is_published: true,
    sort_order: 11,
    team_members: members(t(12), [
      ["Oğuz Kılıç", "Takım Kaptanı"],
      ["Melis Güneş", "Veri Analizi"],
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

/** Demo: "Son hareketler" akışı */
export const sampleActivity: StageUpdate[] = [
  {
    id: 5,
    team_id: t(2),
    stage_id: sub("f", t(2), 2),
    stage_title: "Kritik Tasarım Raporu",
    actor_id: null,
    actor_name: "Can Arslan",
    old_status: "not_started",
    new_status: "in_progress",
    old_due_date: null,
    new_due_date: "2027-04-10",
    note: "Simülasyon testleri sürüyor.",
    note_changed: true,
    created_at: "2026-12-11T16:20:00+03:00",
    teams: { name: "Sağlıkta Yapay Zeka 2", slug: "saglikta-yapay-zeka-2" },
  },
  {
    id: 4,
    team_id: t(1),
    stage_id: sub("f", t(1), 1),
    stage_title: "Ön Tasarım Raporu",
    actor_id: null,
    actor_name: "Emre Demir",
    old_status: "in_progress",
    new_status: "in_progress",
    old_due_date: "2027-01-15",
    new_due_date: "2027-01-15",
    note: "Rapor taslağı %70 tamamlandı.",
    note_changed: true,
    created_at: "2026-12-10T21:05:00+03:00",
    teams: { name: "Sağlıkta Yapay Zeka 1", slug: "saglikta-yapay-zeka-1" },
  },
  {
    id: 3,
    team_id: t(5),
    stage_id: sub("f", t(5), 1),
    stage_title: "Ön Tasarım Raporu",
    actor_id: null,
    actor_name: "Oğuz Kılıç",
    old_status: "in_progress",
    new_status: "failed",
    old_due_date: "2027-01-15",
    new_due_date: "2027-01-15",
    note: "Rapor aşamasında elendik, gelecek yıl tekrar!",
    note_changed: true,
    created_at: "2026-12-08T11:40:00+03:00",
    teams: { name: "Blockchain", slug: "blockchain" },
  },
  {
    id: 2,
    team_id: t(1),
    stage_id: sub("f", t(1), 0),
    stage_title: "Başvuru",
    actor_id: null,
    actor_name: "Emre Demir",
    old_status: "in_progress",
    new_status: "passed",
    old_due_date: "2026-11-30",
    new_due_date: "2026-11-30",
    note: null,
    note_changed: false,
    created_at: "2026-12-01T12:00:00+03:00",
    teams: { name: "Sağlıkta Yapay Zeka 1", slug: "saglikta-yapay-zeka-1" },
  },
];

export const sampleBoard: BoardMember[] = [
  ["Sümeyye Doğan", "Kampüs Elçisi"],
  ["Ergün Talha Engin", "Kampüs Elçi Yardımcısı"],
  ["Onur Koca", "Ar-Ge Üyesi"],
  ["Ömer Karatepe", "Ar-Ge Üyesi"],
  ["Hamza Mert Durmuş", "Ar-Ge Üyesi"],
  ["Ege Ergül", "Ar-Ge Üyesi"],
  ["Bahar Akbana", "Ar-Ge Üyesi"],
  ["İkbal Sena Kavgacı", "Ar-Ge Üyesi"],
  ["Ebra Nur Yanık", "Organizasyon Komite Lideri"],
  ["Ahmet Bedirhan Palta", "Organizasyon Komite Lider Yardımcısı"],
  ["Cansu Kaycı", "Organizasyon Komitesi Üyesi"],
  ["Eylül Naz Açık", "Organizasyon Komitesi Üyesi"],
  ["Sevde Orman", "Sosyal Medya Komite Lideri"],
  ["Sude Aras", "Sosyal Medya Komite Üyesi"],
  ["Furkanalp Güneş", "Etkinlik Sponsorluk Komite Başkanı"],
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

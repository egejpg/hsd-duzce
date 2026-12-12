# HSD Düzce Web Sitesi

Huawei Student Developers Düzce topluluğunun web sitesi.
**Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · Supabase · Framer Motion**

## Hızlı başlangıç

```bash
npm install
npm run dev          # http://localhost:3000
```

Supabase bağlanmadan site **demo modunda** çalışır: `src/data/sample.ts` içindeki örnek veriler gösterilir.

## Sayfalar

| Yol | Açıklama |
|---|---|
| `/` | Ana sayfa: hero, Rakamlarla HSD, öne çıkan etkinlikler, Teknofest, ICT, Bize Katıl |
| `/etkinlikler`, `/etkinlikler/[slug]` | Yaklaşan / geçmiş etkinlikler ve detay |
| `/teknofest`, `/teknofest/[slug]` | Takımlar (herkese açık) + takım detayındaki **gizli durum takibi** |
| `/teknofest/takip` | Durum takibi panosu: yalnızca giriş yapmış takım üyeleri ve yöneticiler |
| `/ict-competition` | Huawei ICT Competition (içerik: `src/data/ict.ts`) |
| `/bizi-taniyin` | Misyon/vizyon, yönetim ekibi, iletişim |
| `/giris`, `/kayit`, `/sifre-yenile` | Hesap işlemleri |
| `/admin/*` | Yönetim paneli (yalnızca `admin` rolü) |

## Yetki modeli

| Rol | Ne yapabilir? |
|---|---|
| Ziyaretçi | Herkese açık sayfaları görür (takım isimleri, katıldıkları alan, üyeler, etkinlikler). Aşama durumlarını **göremez**. |
| Üye (`member`) | Hesabının bağlı olduğu takım(lar)ın yarışma aşamalarını ve aşama geçmişini görür; diğer takımların yalnızca adı, fotoğrafı ve kategorisi görünür. |
| Takım kaptanı (`is_captain`) | Kendi takımının aşamalarını (durum, not, son tarih) ve takım kadrosunu günceller; üyeleri e-postayla hesaplarına bağlayabilir. |
| Core Team (`core`) | Tüm takımların yarışma aşamalarını ve son hareketlerini **salt okunur** olarak takip eder. |
| Yönetici (`admin`) | Her şeyi görür ve yönetir (etkinlik, takım, aşama, kadro, kaptanlık, kullanıcı rolleri, yönetim ekibi, istatistik). |

**Kadro = erişim:** Takım kadrosuna eklenen bir üye e-posta adresiyle kullanıcı hesabına bağlandığında kendi hesabını kullanır (adı profilinden otomatik alınır ve güncellenir) ve takımının durum takibini görür. Henüz kayıtlı değilse davet saklanır; aynı e-postayla kayıt olup doğruladığında hesabı otomatik bağlanır.

Kurallar hem uygulamada hem de veritabanında (**Row Level Security** + koruma tetikleyicileri) uygulanır: `supabase/migrations/0001_init.sql`.

## Supabase kurulumu

1. [supabase.com](https://supabase.com) üzerinde yeni bir proje oluşturun (bölge önerisi: **Frankfurt / eu-central-1**).
2. **SQL Editor**'de sırasıyla çalıştırın:
   - `supabase/migrations/0001_init.sql` (tablolar, roller, koruma tetikleyicileri, RLS kuralları, `media` görsel deposu)
   - `supabase/seed.sql` (örnek veriler; sıfırdan boş başlamak istiyorsanız atlayın)
3. `.env.example` dosyasını `.env.local` olarak kopyalayın, **Project Settings → API** sayfasındaki URL ve *publishable key* değerlerini yazın.
4. **Authentication → URL Configuration**:
   - *Site URL*: sitenin adresi (ör. `https://hsdduzce.com`, geliştirmede `http://localhost:3000`)
   - *Redirect URLs*: `http://localhost:3000/auth/callback` ve `https://<alan-adınız>/auth/callback`
5. *(Yayına çıkmadan önce önerilir)* **Authentication → Emails → SMTP Settings**: Supabase'in yerleşik e-posta servisi saatlik düşük limitlidir; Resend vb. ücretsiz bir SMTP bağlayın.
6. Sunucuyu yeniden başlatın, siteden **kayıt olun** ve kendinizi yönetici yapın:
   ```sql
   update public.profiles set role = 'admin' where email = 'siz@ornek.com';
   ```
7. Artık `/admin` adresinden her şeyi yönetebilirsiniz:
   - **Admin → Kullanıcılar**'dan Core Team üyelerine `Core Team` rolü verin.
   - **Admin → Teknofest Takımları → (takım)** sayfasındaki **Takım kadrosu ve takip erişimi** bölümünden üyeleri e-postalarıyla ekleyin (veya kayıtlı kullanıcı listesinden seçin) ve takım kaptanını işaretleyin. Kaptanlar kendi takım sayfalarından kadrolarını yönetmeye devam edebilir.

## Sık yapılacak değişiklikler

- **Logo:** `public/logo.svg` (tam), `public/logo-mark.svg` (alt yazısız, navbar), `public/logo-white.svg` (koyu zemin), `src/app/icon.svg` (sekme ikonu). Orijinal JPEG: `brand/hsd-logo-original.jpeg`.
- **E-posta, sosyal medya, üyelik formu:** `src/config/site.ts`
- **Renkler / font:** `src/app/globals.css` (`@theme` bloğu)
- **ICT Competition içeriği:** `src/data/ict.ts`
- **Varsayılan Teknofest aşamaları:** `src/data/sample.ts` → `DEFAULT_STAGES`
- Örnek veriyi değiştirdiyseniz `npm run seed:sql` ile `supabase/seed.sql` yeniden üretilir.

## Önbellek

Herkese açık veriler `'use cache'` ile önbelleğe alınır (1 saat). Yönetim panelindeki her değişiklik ilgili
etiketi (`events`, `teams`, `board`, `stats`) anında yeniler, beklemeye gerek yoktur.

## Yayına alma (Vercel)

1. Projeyi GitHub'a gönderin, Vercel'de **Import Project** deyin.
2. Ortam değişkenlerini ekleyin: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SITE_URL`.
3. Supabase *Redirect URLs* listesine yayın adresinin `/auth/callback` yolunu ekleyin.

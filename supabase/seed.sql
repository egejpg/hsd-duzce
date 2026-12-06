-- Otomatik üretildi: npm run seed:sql  (kaynak: src/data/sample.ts)
-- Supabase SQL Editor'de 0001_init.sql'den SONRA çalıştırın.

insert into public.events (id, slug, title, category, summary, description, starts_at, ends_at, location, cover_url, registration_url, is_featured, is_published) values
  ('00000000-0000-4000-b000-000000000001', 'ict-competition-bilgilendirme', 'Huawei ICT Competition 2026–2027 Bilgilendirme Toplantısı', 'Bilgilendirme', 'Yarışmanın kategorileri, takvimi ve hazırlık süreci hakkında her şey. Geçen yılın finalistleri deneyimlerini paylaşıyor.', 'Huawei ICT Competition, dünya çapında 2.000''den fazla üniversiteden öğrencinin katıldığı büyük bir bilişim yarışmasıdır.

Bu toplantıda Network, Cloud ve Computing kategorilerini tanıtacak, sınav takvimini ve çalışma kaynaklarını paylaşacağız. Geçen dönem ulusal finale kalan üyelerimiz de hazırlık sürecini anlatacak.

Katılım ücretsizdir, tüm bölümlerden öğrenciler davetlidir.', '2026-12-10T14:00:00+03:00', '2026-12-10T16:00:00+03:00', 'Düzce Üniversitesi Mühendislik Fakültesi, Konferans Salonu', null, 'https://forms.gle/ornek', true, true),
  ('00000000-0000-4000-b000-000000000002', 'harmonyos-uygulama-gelistirme-atolyesi', 'HarmonyOS ile Uygulama Geliştirmeye Giriş', 'Atölye', 'ArkTS ve DevEco Studio ile sıfırdan ilk HarmonyOS uygulamanı geliştir. Bilgisayarını getirmeyi unutma!', 'Uygulamalı bu atölyede DevEco Studio kurulumundan başlayarak ArkTS ile basit bir uygulama geliştireceğiz.

Gereksinimler: Kişisel bilgisayar, temel programlama bilgisi.

Kontenjan 40 kişiyle sınırlıdır.', '2026-12-17T13:30:00+03:00', '2026-12-17T17:00:00+03:00', 'Bilgisayar Mühendisliği Lab-3', null, 'https://forms.gle/ornek', true, true),
  ('00000000-0000-4000-b000-000000000003', 'huawei-cloud-yapay-zeka-atolyesi', 'Yapay Zeka ve Bulut: Huawei Cloud Atölyesi', 'Atölye', 'ModelArts ile model eğitimi, bulutta dağıtım ve gerçek bir proje üzerinden uçtan uca yapay zeka süreci.', 'Huawei Cloud ModelArts platformunda veri hazırlama, model eğitimi ve dağıtımı adımlarını uygulamalı olarak işleyeceğiz.

Atölye sonunda katılımcılara katılım sertifikası verilecektir.', '2027-01-08T10:00:00+03:00', '2027-01-08T15:00:00+03:00', 'Teknoloji Fakültesi, Amfi 2', null, null, true, true),
  ('00000000-0000-4000-b000-000000000004', 'teknofest-takim-tanisma-gunu', 'Teknofest Takım Tanışma Günü', 'Buluşma', 'Takım arayanlarla üye arayan takımları bir araya getirdik. 5 takım yeni üyeleriyle tanıştı.', 'Teknofest 2027 dönemi için takım kurmak ya da bir takıma katılmak isteyen öğrencileri buluşturduk. Takım kaptanları projelerini tanıttı, katılımcılar ilgi alanlarına göre takımlarla eşleşti.', '2026-11-12T15:00:00+03:00', '2026-11-12T18:00:00+03:00', 'Kampüs Kültür Merkezi', null, null, false, true),
  ('00000000-0000-4000-b000-000000000005', 'kariyer-sohbetleri-huawei-muhendisleri', 'Kariyer Sohbetleri: Huawei Mühendisleriyle', 'Söyleşi', 'Huawei Türkiye Ar-Ge''den mühendisler, sektöre giriş ve staj süreçleri hakkındaki soruları yanıtladı.', 'Huawei Türkiye Ar-Ge Merkezi''nden konuklarımızla yazılım ve ağ teknolojilerinde kariyer, staj başvuruları ve mülakat süreçleri üzerine samimi bir sohbet gerçekleştirdik.', '2026-10-22T14:00:00+03:00', '2026-10-22T16:00:00+03:00', 'Online (Zoom)', null, null, false, true)
on conflict (id) do nothing;

insert into public.teams (id, slug, name, category, summary, description, logo_url, photo_url, season, advisor, is_published, sort_order) values
  ('00000000-0000-4000-a000-000000000001', 'otonom-81', 'Otonom 81', 'Robotaksi-Binek Otonom Araç', 'Kampüs içinde güvenli şekilde ilerleyebilen tam otonom bir binek araç geliştiriyoruz.', 'Otonom 81, şerit takibi, trafik işareti tanıma ve engel algılama yeteneklerine sahip otonom bir araç geliştiriyor. Yazılım tarafında ROS 2 ve derin öğrenme tabanlı algılama modelleri kullanıyoruz.', null, null, '2027', 'Dr. Öğr. Üyesi Mehmet Kaya', true, 0),
  ('00000000-0000-4000-a000-000000000002', 'kuzgun-iha', 'Kuzgun İHA', 'Uluslararası İnsansız Hava Aracı', 'Otonom görev yapabilen sabit kanatlı bir insansız hava aracı tasarlıyoruz.', 'Kuzgun İHA, otonom kalkış-iniş ve görüntü işleme tabanlı hedef tespiti yapabilen sabit kanatlı bir İHA geliştiriyor.', null, null, '2027', 'Doç. Dr. Ayşe Yıldız', true, 1),
  ('00000000-0000-4000-a000-000000000003', 'neuramed', 'NeuraMed', 'Sağlıkta Yapay Zeka', 'Göğüs röntgenlerinden erken teşhis yapan bir yapay zeka modeli eğitiyoruz.', 'NeuraMed, açık veri setleri üzerinde eğittiği derin öğrenme modelleriyle göğüs röntgenlerinden hastalık tespiti yapan, hekimlere karar desteği sunan bir sistem geliştiriyor.', null, null, '2027', 'Prof. Dr. Ali Vural', true, 2),
  ('00000000-0000-4000-a000-000000000004', 'lingua-tr', 'Lingua TR', 'Türkçe Doğal Dil İşleme', 'Türkçe metinlerde duygu ve niyet analizi yapan bir dil modeli geliştiriyoruz.', 'Lingua TR, Türkçe müşteri yorumlarında duygu ve niyet analizini yüksek doğrulukla yapan, hafif ve hızlı bir dil modeli üzerinde çalışıyor.', null, null, '2027', 'Dr. Öğr. Üyesi Fatma Erdem', true, 3),
  ('00000000-0000-4000-a000-000000000005', 'siber-kalkan', 'Siber Kalkan', 'Siber Güvenlik', 'Ağ trafiğindeki anormallikleri gerçek zamanlı tespit eden bir sistem kuruyoruz.', 'Siber Kalkan, makine öğrenmesi ile ağ trafiğindeki saldırı girişimlerini gerçek zamanlı tespit eden ve raporlayan bir saldırı tespit sistemi geliştiriyor.', null, null, '2027', null, true, 4)
on conflict (id) do nothing;

insert into public.team_members (id, team_id, full_name, role, linkedin_url, sort_order) values
  ('00000000-0000-4000-e000-000001000001', '00000000-0000-4000-a000-000000000001', 'Emre Demir', 'Takım Kaptanı', null, 0),
  ('00000000-0000-4000-e000-000001000002', '00000000-0000-4000-a000-000000000001', 'Zeynep Aksoy', 'Yazılım', null, 1),
  ('00000000-0000-4000-e000-000001000003', '00000000-0000-4000-a000-000000000001', 'Burak Çelik', 'Elektronik', null, 2),
  ('00000000-0000-4000-e000-000001000004', '00000000-0000-4000-a000-000000000001', 'Elif Şahin', 'Mekanik', null, 3),
  ('00000000-0000-4000-e000-000002000001', '00000000-0000-4000-a000-000000000002', 'Can Arslan', 'Takım Kaptanı', null, 0),
  ('00000000-0000-4000-e000-000002000002', '00000000-0000-4000-a000-000000000002', 'Selin Koç', 'Aviyonik', null, 1),
  ('00000000-0000-4000-e000-000002000003', '00000000-0000-4000-a000-000000000002', 'Mert Öztürk', 'Görüntü İşleme', null, 2),
  ('00000000-0000-4000-e000-000003000001', '00000000-0000-4000-a000-000000000003', 'Deniz Yalçın', 'Takım Kaptanı', null, 0),
  ('00000000-0000-4000-e000-000003000002', '00000000-0000-4000-a000-000000000003', 'İrem Aydın', 'Veri Bilimi', null, 1),
  ('00000000-0000-4000-e000-000003000003', '00000000-0000-4000-a000-000000000003', 'Kaan Polat', 'Yazılım', null, 2),
  ('00000000-0000-4000-e000-000004000001', '00000000-0000-4000-a000-000000000004', 'Ahmet Kurt', 'Takım Kaptanı', null, 0),
  ('00000000-0000-4000-e000-000004000002', '00000000-0000-4000-a000-000000000004', 'Buse Tekin', 'NLP', null, 1),
  ('00000000-0000-4000-e000-000005000001', '00000000-0000-4000-a000-000000000005', 'Oğuz Kılıç', 'Takım Kaptanı', null, 0),
  ('00000000-0000-4000-e000-000005000002', '00000000-0000-4000-a000-000000000005', 'Melis Güneş', 'Ağ Güvenliği', null, 1),
  ('00000000-0000-4000-e000-000005000003', '00000000-0000-4000-a000-000000000005', 'Yusuf Doğan', 'Yazılım', null, 2)
on conflict (id) do nothing;

insert into public.team_stages (id, team_id, title, sort_order, status, due_date, note) values
  ('00000000-0000-4000-f000-000001000001', '00000000-0000-4000-a000-000000000001', 'Başvuru', 0, 'passed', '2026-11-30', null),
  ('00000000-0000-4000-f000-000001000002', '00000000-0000-4000-a000-000000000001', 'Ön Tasarım Raporu', 1, 'in_progress', '2027-01-15', 'Rapor taslağı %70 tamamlandı.'),
  ('00000000-0000-4000-f000-000001000003', '00000000-0000-4000-a000-000000000001', 'Kritik Tasarım Raporu', 2, 'not_started', '2027-04-10', null),
  ('00000000-0000-4000-f000-000001000004', '00000000-0000-4000-a000-000000000001', 'Finale Kalma', 3, 'not_started', '2027-06-01', null),
  ('00000000-0000-4000-f000-000001000005', '00000000-0000-4000-a000-000000000001', 'Final', 4, 'not_started', '2027-08-25', null),
  ('00000000-0000-4000-f000-000001000006', '00000000-0000-4000-a000-000000000001', 'Derece', 5, 'not_started', null, null),
  ('00000000-0000-4000-f000-000002000001', '00000000-0000-4000-a000-000000000002', 'Başvuru', 0, 'passed', '2026-11-30', null),
  ('00000000-0000-4000-f000-000002000002', '00000000-0000-4000-a000-000000000002', 'Ön Tasarım Raporu', 1, 'passed', '2027-01-15', null),
  ('00000000-0000-4000-f000-000002000003', '00000000-0000-4000-a000-000000000002', 'Kritik Tasarım Raporu', 2, 'in_progress', '2027-04-10', 'Simülasyon testleri sürüyor.'),
  ('00000000-0000-4000-f000-000002000004', '00000000-0000-4000-a000-000000000002', 'Finale Kalma', 3, 'not_started', '2027-06-01', null),
  ('00000000-0000-4000-f000-000002000005', '00000000-0000-4000-a000-000000000002', 'Final', 4, 'not_started', '2027-08-25', null),
  ('00000000-0000-4000-f000-000002000006', '00000000-0000-4000-a000-000000000002', 'Derece', 5, 'not_started', null, null),
  ('00000000-0000-4000-f000-000003000001', '00000000-0000-4000-a000-000000000003', 'Başvuru', 0, 'passed', '2026-11-30', null),
  ('00000000-0000-4000-f000-000003000002', '00000000-0000-4000-a000-000000000003', 'Ön Tasarım Raporu', 1, 'in_progress', '2027-01-15', null),
  ('00000000-0000-4000-f000-000003000003', '00000000-0000-4000-a000-000000000003', 'Kritik Tasarım Raporu', 2, 'not_started', '2027-04-10', null),
  ('00000000-0000-4000-f000-000003000004', '00000000-0000-4000-a000-000000000003', 'Finale Kalma', 3, 'not_started', '2027-06-01', null),
  ('00000000-0000-4000-f000-000003000005', '00000000-0000-4000-a000-000000000003', 'Final', 4, 'not_started', '2027-08-25', null),
  ('00000000-0000-4000-f000-000003000006', '00000000-0000-4000-a000-000000000003', 'Derece', 5, 'not_started', null, null),
  ('00000000-0000-4000-f000-000004000001', '00000000-0000-4000-a000-000000000004', 'Başvuru', 0, 'passed', '2026-11-30', null),
  ('00000000-0000-4000-f000-000004000002', '00000000-0000-4000-a000-000000000004', 'Ön Tasarım Raporu', 1, 'not_started', '2027-01-15', null),
  ('00000000-0000-4000-f000-000004000003', '00000000-0000-4000-a000-000000000004', 'Kritik Tasarım Raporu', 2, 'not_started', '2027-04-10', null),
  ('00000000-0000-4000-f000-000004000004', '00000000-0000-4000-a000-000000000004', 'Finale Kalma', 3, 'not_started', '2027-06-01', null),
  ('00000000-0000-4000-f000-000004000005', '00000000-0000-4000-a000-000000000004', 'Final', 4, 'not_started', '2027-08-25', null),
  ('00000000-0000-4000-f000-000004000006', '00000000-0000-4000-a000-000000000004', 'Derece', 5, 'not_started', null, null),
  ('00000000-0000-4000-f000-000005000001', '00000000-0000-4000-a000-000000000005', 'Başvuru', 0, 'passed', '2026-11-30', null),
  ('00000000-0000-4000-f000-000005000002', '00000000-0000-4000-a000-000000000005', 'Ön Tasarım Raporu', 1, 'failed', '2027-01-15', 'Rapor aşamasında elendik, gelecek yıl tekrar!'),
  ('00000000-0000-4000-f000-000005000003', '00000000-0000-4000-a000-000000000005', 'Kritik Tasarım Raporu', 2, 'not_started', '2027-04-10', null),
  ('00000000-0000-4000-f000-000005000004', '00000000-0000-4000-a000-000000000005', 'Finale Kalma', 3, 'not_started', '2027-06-01', null),
  ('00000000-0000-4000-f000-000005000005', '00000000-0000-4000-a000-000000000005', 'Final', 4, 'not_started', '2027-08-25', null),
  ('00000000-0000-4000-f000-000005000006', '00000000-0000-4000-a000-000000000005', 'Derece', 5, 'not_started', null, null)
on conflict (id) do nothing;

insert into public.board_members (id, full_name, title, photo_url, linkedin_url, sort_order) values
  ('00000000-0000-4000-c000-000000000001', 'Ece Yılmaz', 'Kulüp Başkanı', null, null, 0),
  ('00000000-0000-4000-c000-000000000002', 'Barış Aydemir', 'Başkan Yardımcısı', null, null, 1),
  ('00000000-0000-4000-c000-000000000003', 'Nisa Karaca', 'Teknik Lider', null, null, 2),
  ('00000000-0000-4000-c000-000000000004', 'Onur Esen', 'Etkinlik Koordinatörü', null, null, 3),
  ('00000000-0000-4000-c000-000000000005', 'Gizem Uçar', 'ICT Competition Koordinatörü', null, null, 4),
  ('00000000-0000-4000-c000-000000000006', 'Tolga Bayram', 'Sosyal Medya Sorumlusu', null, null, 5)
on conflict (id) do nothing;

insert into public.site_stats (id, label, value, suffix, sort_order) values
  ('00000000-0000-4000-d000-000000000001', 'Aktif Üye', 250, '+', 0),
  ('00000000-0000-4000-d000-000000000002', 'Etkinlik', 40, '+', 1),
  ('00000000-0000-4000-d000-000000000003', 'Teknofest Takımı', 5, '', 2),
  ('00000000-0000-4000-d000-000000000004', 'ICT Finalisti', 3, '', 3)
on conflict (id) do nothing;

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
  ('00000000-0000-4000-a000-000000000001', 'saglikta-yapay-zeka-1', 'Sağlıkta Yapay Zeka 1', 'Sağlıkta Yapay Zeka', 'Beyin BT görüntülerinden inme bulgularını tespit eden bir yapay zeka modeli geliştiriyoruz.', 'Acil serviste hekimlere zaman kazandırmak için beyin BT kesitlerinde iskemik ve hemorajik inme bulgularını işaretleyen bir derin öğrenme modeli üzerinde çalışıyoruz. Modeli açık veri setleriyle eğitiyor, sonuçları işaretli bölgeler ve güven skorlarıyla gösteren bir arayüz hazırlıyoruz.', null, null, '2027', 'Dr. Öğr. Üyesi İbrahim Yücedağ', true, 0),
  ('00000000-0000-4000-a000-000000000002', 'saglikta-yapay-zeka-2', 'Sağlıkta Yapay Zeka 2', 'Sağlıkta Yapay Zeka', 'Retina fotoğraflarından diyabetik retinopatiyi erken evrede yakalayan bir sistem geliştiriyoruz.', 'Göz dibi fotoğraflarını analiz ederek diyabetik retinopatinin evresini belirleyen bir görüntü sınıflandırma modeli eğitiyoruz. Hedefimiz, göz doktoruna erişimin sınırlı olduğu yerlerde taramayı hızlandıran ve şüpheli vakaları önceliklendiren bir karar destek aracı ortaya koymak.', null, null, '2027', 'Doç. Dr. Ayşe Yıldız', true, 1),
  ('00000000-0000-4000-a000-000000000003', 'pardus-hata-yakalama', 'Pardus Hata Yakalama', 'Pardus Hata Yakalama ve Öneri Takımı', 'Pardus''ta karşılaştığımız hataları raporluyor, çözüm ve iyileştirme önerileri geliştiriyoruz.', 'Pardus''un güncel sürümünü farklı donanımlarda ve günlük kullanım senaryolarında test ediyoruz. Bulduğumuz hataları yeniden üretilebilir adımlarla raporluyor, kullanılabilirliği artıracak önerileri ve mümkün olanlar için yamaları hazırlıyoruz.', null, null, '2027', 'Prof. Dr. Ali Vural', true, 2),
  ('00000000-0000-4000-a000-000000000004', 'tarim-teknolojileri', 'Tarım Teknolojileri', 'Tarım Teknolojileri Takımı', 'Toprak ve hava verisine göre sulama zamanını öneren akıllı bir sulama sistemi kuruyoruz.', 'Bahçeye yerleştirdiğimiz düşük maliyetli sensörlerle toprak nemi, sıcaklık ve yağış verisini topluyor; bu veriyi hava tahminleriyle birleştirerek hangi parselin ne zaman ve ne kadar sulanması gerektiğini öneren bir sistem geliştiriyoruz. İlk hedefimiz Düzce''deki fındık bahçelerinde su kullanımını azaltmak.', null, null, '2027', 'Dr. Öğr. Üyesi Fatma Erdem', true, 3),
  ('00000000-0000-4000-a000-000000000005', 'blockchain', 'Blockchain', 'Blockchain Takımı', 'Diploma ve sertifikaların doğrulanması için blokzincir tabanlı bir sistem geliştiriyoruz.', 'Diploma, transkript ve sertifika gibi belgelerin özetlerini blokzincire kaydederek kurumların bu belgeleri aracı olmadan ve saniyeler içinde doğrulayabileceği bir sistem kuruyoruz. Akıllı sözleşmeleri Solidity ile yazıyor, doğrulama için sade bir web arayüzü hazırlıyoruz.', null, null, '2027', null, true, 4),
  ('00000000-0000-4000-a000-000000000006', 'cip-tasarimi-1', 'Çip Tasarımı 1', 'Çip Tasarımı Takımı', 'RISC-V tabanlı, düşük güç tüketimli bir işlemci çekirdeği tasarlıyoruz.', 'RV32I komut setini destekleyen, beş aşamalı boru hattına sahip bir işlemci çekirdeğini Verilog ile tasarlıyoruz. Tasarımı simülasyonda ve FPGA üzerinde doğruluyor, ardından açık kaynak araçlarla fiziksel serim aşamasına taşımayı hedefliyoruz.', null, null, '2027', null, true, 5),
  ('00000000-0000-4000-a000-000000000007', 'cip-tasarimi-2', 'Çip Tasarımı 2', 'Çip Tasarımı Takımı', 'Uç cihazlarda yapay zeka çıkarımını hızlandıran bir donanım hızlandırıcı tasarlıyoruz.', 'Küçük sinir ağlarındaki matris çarpımlarını hızlandıran, sistolik dizi tabanlı bir hızlandırıcı tasarlıyoruz. Tasarımı FPGA üzerinde bir görüntü sınıflandırma modeliyle test ediyor, hız ve güç tüketimini bir mikrodenetleyiciyle karşılaştırıyoruz.', null, null, '2027', null, true, 6),
  ('00000000-0000-4000-a000-000000000008', 'lojistik-optimizasyonu', 'Lojistik Optimizasyonu', 'Yapay Zeka Destekli Lojistik Anahat Optimizasyonu Takımı', 'Teslimat araçları için en verimli rotayı ve yükleme planını çıkaran bir sistem geliştiriyoruz.', 'Talep tahmini, araç kapasitesi ve teslimat zaman aralıklarını birlikte ele alarak araç rotalama problemini çözen bir sistem üzerinde çalışıyoruz. Pekiştirmeli öğrenmeyi klasik sezgisel yöntemlerle birleştiriyor, sonuçları gerçek trafik verisiyle test ediyoruz.', null, null, '2027', null, true, 7),
  ('00000000-0000-4000-a000-000000000009', 'havacilikta-yapay-zeka', 'Havacılıkta Yapay Zeka', 'Havacılıkta Yapay Zeka Takımı', 'Uçak motoru sensör verilerinden arızayı önceden tahmin eden bir model geliştiriyoruz.', 'Motor sensörlerinden gelen sıcaklık, basınç ve titreşim verilerini kullanarak bileşenlerin kalan kullanım ömrünü tahmin eden bir model eğitiyoruz. Amacımız bakımın arıza olduktan sonra değil, arıza olmadan önce planlanabilmesi.', null, null, '2027', null, true, 8),
  ('00000000-0000-4000-a000-000000000010', 'sifir-atik', 'Sıfır Atık', 'Sıfır Atık & Döngüsel Ekonomi Takımı', 'Atıkları görüntüden tanıyıp doğru geri dönüşüm kutusuna yönlendiren bir sistem kuruyoruz.', 'Kampüsteki atık noktalarına yerleştirilecek kamera destekli bir sistemle plastik, kâğıt, cam ve metal atıkları ayırt ediyoruz. Toplanan verilerle hangi noktada ne kadar ve ne tür atık çıktığını gösteren bir panel hazırlıyor, geri kazanım oranını artırmayı hedefliyoruz.', null, null, '2027', null, true, 9),
  ('00000000-0000-4000-a000-000000000011', 'dil-ajanlari', 'Dil Ajanları', 'Yapay Zeka Dil Ajanları Takımı', 'Öğrencilere üniversite işlemlerinde yardımcı olan Türkçe bir yapay zeka ajanı geliştiriyoruz.', 'Ders kaydı, sınav takvimi ve yönetmelikler gibi konulardaki soruları resmi kaynaklara dayanarak yanıtlayan, gerektiğinde işlem adımlarını kullanıcıyla birlikte yürüten bir dil ajanı üzerinde çalışıyoruz. Yanıtların kaynağını göstermesine ve uydurma bilgi üretmemesine özellikle önem veriyoruz.', null, null, '2027', null, true, 10),
  ('00000000-0000-4000-a000-000000000012', 'finansal-teknolojiler', 'Finansal Teknolojiler', 'Finansal Teknolojiler Takımı', 'Gençlerin harcamalarını takip edip bütçe hedefi koymasını kolaylaştıran bir finans asistanı geliştiriyoruz.', 'Banka hareketlerini otomatik olarak kategorilere ayıran, harcama alışkanlıklarını özetleyen ve kişiye uygun tasarruf önerileri sunan bir mobil uygulama üzerinde çalışıyoruz. Şüpheli işlemleri fark edip kullanıcıyı uyaran bir dolandırıcılık tespit modülü de projenin parçası.', null, null, '2027', null, true, 11)
on conflict (id) do nothing;

insert into public.team_members (id, team_id, full_name, role, linkedin_url, is_captain, sort_order) values
  ('00000000-0000-4000-e000-000001000001', '00000000-0000-4000-a000-000000000001', 'Çağatay Utku Çamyar', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000001000002', '00000000-0000-4000-a000-000000000001', 'Serkan Ertürk', 'Yazılım', null, false, 1),
  ('00000000-0000-4000-e000-000001000003', '00000000-0000-4000-a000-000000000001', 'Ahmet Fatih Bezal', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000001000004', '00000000-0000-4000-a000-000000000001', 'Doğan Aslan', 'Yazılım', null, false, 3),
  ('00000000-0000-4000-e000-000001000005', '00000000-0000-4000-a000-000000000001', 'Ahmet Selim Osman', 'Yazılım', null, false, 4),
  ('00000000-0000-4000-e000-000002000001', '00000000-0000-4000-a000-000000000002', 'Onur Koca', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000002000002', '00000000-0000-4000-a000-000000000002', 'Selin Koç', 'Model Geliştirme', null, false, 1),
  ('00000000-0000-4000-e000-000002000003', '00000000-0000-4000-a000-000000000002', 'Mert Öztürk', 'Görüntü İşleme', null, false, 2),
  ('00000000-0000-4000-e000-000003000001', '00000000-0000-4000-a000-000000000003', 'Deniz Yalçın', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000003000002', '00000000-0000-4000-a000-000000000003', 'İrem Aydın', 'Test ve Raporlama', null, false, 1),
  ('00000000-0000-4000-e000-000003000003', '00000000-0000-4000-a000-000000000003', 'Kaan Polat', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000004000001', '00000000-0000-4000-a000-000000000004', 'Ahmet Kurt', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000004000002', '00000000-0000-4000-a000-000000000004', 'Buse Tekin', 'Gömülü Sistemler', null, false, 1),
  ('00000000-0000-4000-e000-000005000001', '00000000-0000-4000-a000-000000000005', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000005000002', '00000000-0000-4000-a000-000000000005', 'Melis Güneş', 'Akıllı Sözleşmeler', null, false, 1),
  ('00000000-0000-4000-e000-000005000003', '00000000-0000-4000-a000-000000000005', 'Yusuf Doğan', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000006000001', '00000000-0000-4000-a000-000000000006', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000006000002', '00000000-0000-4000-a000-000000000006', 'Melis Güneş', 'RTL Tasarım', null, false, 1),
  ('00000000-0000-4000-e000-000006000003', '00000000-0000-4000-a000-000000000006', 'Yusuf Doğan', 'Doğrulama', null, false, 2),
  ('00000000-0000-4000-e000-000007000001', '00000000-0000-4000-a000-000000000007', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000007000002', '00000000-0000-4000-a000-000000000007', 'Melis Güneş', 'Donanım Tasarımı', null, false, 1),
  ('00000000-0000-4000-e000-000007000003', '00000000-0000-4000-a000-000000000007', 'Yusuf Doğan', 'FPGA Doğrulama', null, false, 2),
  ('00000000-0000-4000-e000-000008000001', '00000000-0000-4000-a000-000000000008', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000008000002', '00000000-0000-4000-a000-000000000008', 'Melis Güneş', 'Optimizasyon', null, false, 1),
  ('00000000-0000-4000-e000-000008000003', '00000000-0000-4000-a000-000000000008', 'Yusuf Doğan', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000009000001', '00000000-0000-4000-a000-000000000009', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000009000002', '00000000-0000-4000-a000-000000000009', 'Melis Güneş', 'Veri Bilimi', null, false, 1),
  ('00000000-0000-4000-e000-000009000003', '00000000-0000-4000-a000-000000000009', 'Yusuf Doğan', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000010000001', '00000000-0000-4000-a000-000000000010', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000010000002', '00000000-0000-4000-a000-000000000010', 'Melis Güneş', 'Görüntü İşleme', null, false, 1),
  ('00000000-0000-4000-e000-000010000003', '00000000-0000-4000-a000-000000000010', 'Yusuf Doğan', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000011000001', '00000000-0000-4000-a000-000000000011', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000011000002', '00000000-0000-4000-a000-000000000011', 'Melis Güneş', 'Dil Modelleri', null, false, 1),
  ('00000000-0000-4000-e000-000011000003', '00000000-0000-4000-a000-000000000011', 'Yusuf Doğan', 'Yazılım', null, false, 2),
  ('00000000-0000-4000-e000-000012000001', '00000000-0000-4000-a000-000000000012', 'Oğuz Kılıç', 'Takım Kaptanı', null, true, 0),
  ('00000000-0000-4000-e000-000012000002', '00000000-0000-4000-a000-000000000012', 'Melis Güneş', 'Veri Analizi', null, false, 1),
  ('00000000-0000-4000-e000-000012000003', '00000000-0000-4000-a000-000000000012', 'Yusuf Doğan', 'Yazılım', null, false, 2)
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
  ('00000000-0000-4000-c000-000000000001', 'Sümeyye Doğan', 'Kampüs Elçisi', null, null, 0),
  ('00000000-0000-4000-c000-000000000002', 'Ergün Talha Engin', 'Kampüs Elçi Yardımcısı', null, null, 1),
  ('00000000-0000-4000-c000-000000000003', 'Onur Koca', 'Ar-Ge Üyesi', null, null, 2),
  ('00000000-0000-4000-c000-000000000004', 'Ömer Karatepe', 'Ar-Ge Üyesi', null, null, 3),
  ('00000000-0000-4000-c000-000000000005', 'Hamza Mert Durmuş', 'Ar-Ge Üyesi', null, null, 4),
  ('00000000-0000-4000-c000-000000000006', 'Ege Ergül', 'Ar-Ge Üyesi', null, null, 5),
  ('00000000-0000-4000-c000-000000000007', 'Bahar Akbana', 'Ar-Ge Üyesi', null, null, 6),
  ('00000000-0000-4000-c000-000000000008', 'İkbal Sena Kavgacı', 'Ar-Ge Üyesi', null, null, 7),
  ('00000000-0000-4000-c000-000000000009', 'Ebra Nur Yanık', 'Organizasyon Komite Lideri', null, null, 8),
  ('00000000-0000-4000-c000-000000000010', 'Ahmet Bedirhan Palta', 'Organizasyon Komite Lider Yardımcısı', null, null, 9),
  ('00000000-0000-4000-c000-000000000011', 'Cansu Kaycı', 'Organizasyon Komitesi Üyesi', null, null, 10),
  ('00000000-0000-4000-c000-000000000012', 'Eylül Naz Açık', 'Organizasyon Komitesi Üyesi', null, null, 11),
  ('00000000-0000-4000-c000-000000000013', 'Sevde Orman', 'Sosyal Medya Komite Lideri', null, null, 12),
  ('00000000-0000-4000-c000-000000000014', 'Sude Aras', 'Sosyal Medya Komite Üyesi', null, null, 13),
  ('00000000-0000-4000-c000-000000000015', 'Furkanalp Güneş', 'Etkinlik Sponsorluk Komite Başkanı', null, null, 14)
on conflict (id) do nothing;

insert into public.site_stats (id, label, value, suffix, sort_order) values
  ('00000000-0000-4000-d000-000000000001', 'Aktif Üye', 250, '+', 0),
  ('00000000-0000-4000-d000-000000000002', 'Etkinlik', 40, '+', 1),
  ('00000000-0000-4000-d000-000000000003', 'Teknofest Takımı', 5, '', 2),
  ('00000000-0000-4000-d000-000000000004', 'ICT Finalisti', 3, '', 3)
on conflict (id) do nothing;

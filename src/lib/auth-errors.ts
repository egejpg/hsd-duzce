/** Supabase Auth hata mesajlarını Türkçeleştirir */
export function translateAuthError(message: string) {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials")) return "E-posta veya şifre hatalı.";
  if (m.includes("email not confirmed")) return "E-posta adresin henüz doğrulanmamış. Gelen kutunu kontrol et.";
  if (m.includes("user already registered")) return "Bu e-posta ile zaten bir hesap var.";
  if (m.includes("password should be at least")) return "Şifre en az 6 karakter olmalı.";
  if (m.includes("rate limit") || m.includes("too many")) return "Çok fazla deneme yapıldı, lütfen biraz sonra tekrar dene.";
  if (m.includes("same password") || m.includes("different from the old")) return "Yeni şifre eskisinden farklı olmalı.";
  return "Bir hata oluştu: " + message;
}

/** Açık yönlendirmeyi önlemek için yalnızca site içi yolları kabul eder */
export function safeNext(next: string | null | undefined, fallback = "/teknofest/takip") {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}

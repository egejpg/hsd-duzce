/**
 * Sayfa boyanmadan önce kayıtlı temayı uygular (renk "yanıp sönmesi" olmaz).
 * Kayıt yoksa aydınlık tema varsayılır.
 */
const script = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

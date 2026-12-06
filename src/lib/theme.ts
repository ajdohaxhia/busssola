/** Tema chiaro/scuro: chiave di salvataggio e script anti-flash (usato nel layout server). */
export const THEME_STORAGE_KEY = 'busssola-theme'

/**
 * Script eseguito prima del primo rendering (inline nel <head>): applica il tema
 * salvato o, in mancanza, quello del sistema (prefers-color-scheme), senza flash.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`

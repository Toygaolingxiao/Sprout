/**
 * Runs inline in <head> before first paint so dark-mode users do not get
 * a white flash on cold load (the .dark class used to be added only in
 * a post-hydration effect) and the saved font size applies immediately.
 * Keep in sync with theme-provider.tsx (storage key + values).
 */
export const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-color-scheme: dark)').matches){d.classList.add('dark');}var f=window.localStorage.getItem('sprout-font-size');if(f==='small'||f==='medium'||f==='large'){d.setAttribute('data-font-size',f);}}catch(e){}})();`;

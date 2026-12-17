export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "sweezy-theme";
export const resolveTheme = (value: string | null): Theme => value === "dark" ? "dark" : "light";

// Runs before paint and shares the provider's light-by-default policy.
export const THEME_BOOTSTRAP = `(function(){var t='light';try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='dark')t='dark';}catch(e){}var r=document.documentElement;r.classList.toggle('dark',t==='dark');r.dataset.theme=t;try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)r.dataset.motion='on';}catch(e){}r.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#0b100c':'#f6f6f3';})();`;

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0b100c" : "#f6f6f3");
}

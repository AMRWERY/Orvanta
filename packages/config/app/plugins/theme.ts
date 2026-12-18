// import { THEME_KEY } from "../composables/useTheme";

// Inline script runs before first paint -> no flash of the wrong theme.
export default defineNuxtPlugin(() => {
  useHead({
    script: [{
      key: "orvanta-theme-init",
      innerHTML: `(()=>{try{var m=localStorage.getItem("${THEME_KEY}")||"system";var d=m==="dark"||(m==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`,
      tagPosition: "head",
    }],
  });
});

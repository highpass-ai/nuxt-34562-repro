export default defineNuxtConfig({
  modules: [
    "@nuxt/icon",
    "@nuxtjs/google-fonts",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "dayjs-nuxt",
    "@nuxt/eslint",
    "@nuxtjs/supabase",
  ],
  supabase: {
    useSsrCookies: false,
    redirectOptions: {
      login: "/login",
      callback: "/confirm",
      exclude: ["/organizations/**"],
      saveRedirectToCookie: true,
    },
  },
  compatibilityDate: "2025-01-13",
});

export default defineNuxtPlugin((nuxtApp) => {
  // @ts-ignore
  if (typeof window !== "undefined" && window.Telegram) {
    // @ts-ignore
    const { Telegram } = window;
    nuxtApp.provide('tg', Telegram.WebApp)
    Telegram.WebApp.ready()
  }
})

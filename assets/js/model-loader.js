// Prepare the viewer near the viewport without stealing focus or scrolling.
const modelHost = document.getElementById("interactive-model");
const modelIntro = document.getElementById("model-intro");
const retryButton = document.getElementById("retry-model");
const modelMessage = document.getElementById("model-message");
const toolbar = document.querySelector(".model-toolbar");
const loading = document.getElementById("model-loading");
const isArabic = document.documentElement.lang.toLowerCase().startsWith("ar");
const isSwedish = document.documentElement.lang.toLowerCase().startsWith("sv");

if (modelHost && modelIntro && modelMessage) {
  const text = isArabic ? {
    loading: "جارٍ تحميل النموذج ثلاثي الأبعاد…",
    unavailable: "لا يدعم هذا المتصفّح عرض النموذج ثلاثي الأبعاد. يمكنك تكبير الصورة أو مشاهدة العرض العملي أعلاه.",
    failed: "تعذّر تحميل النموذج ثلاثي الأبعاد. يمكنك إعادة المحاولة أو تكبير الصورة أو مشاهدة العرض العملي.",
  } : isSwedish ? {
    loading: "Laddar 3D-modellen…",
    unavailable: "Webbläsaren kan inte visa 3D-modellen. Du kan förstora bilden eller se demonstrationen ovan.",
    failed: "Det gick inte att ladda 3D-modellen. Försök igen, förstora bilden eller se demonstrationen.",
  } : {
    loading: "Loading the 3D model…",
    unavailable: "This browser cannot display the 3D model. You can enlarge the image or watch the demonstration above.",
    failed: "The 3D model could not be loaded. Try again, enlarge the image or watch the demonstration.",
  };
  // On phones, show the model before its taller, wrapping toolbar.
  const stage = modelHost.closest(".model-stage");
  const compact = window.matchMedia("(max-width: 700px)");
  function placeToolbar() {
    if (!stage || !toolbar) return;
    const active = toolbar.contains(document.activeElement) ? document.activeElement : null;
    if (compact.matches) stage.after(toolbar);
    else stage.before(toolbar);
    active?.focus({ preventScroll: true });
  }
  placeToolbar();
  compact.addEventListener("change", placeToolbar);

  let timer;
  let state = "idle";

  function fallback(message, retryable = true) {
    const restoreFocus = modelHost.contains(document.activeElement) ||
      toolbar?.contains(document.activeElement);
    clearTimeout(timer);
    state = "failed";
    modelHost.removeAttribute("aria-busy");
    modelHost.hidden = true;
    if (toolbar) toolbar.hidden = true;
    if (loading) loading.hidden = true;
    modelIntro.hidden = false;
    modelMessage.textContent = message;
    if (retryButton) retryButton.hidden = !retryable;
    if (restoreFocus) modelMessage.focus({ preventScroll: true });
  }

  function supportsGraphics() {
    try {
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl2");
      if (!gl) return false;
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return true;
    } catch {
      return false;
    }
  }

  modelHost.addEventListener("model-ready", () => {
    if (state !== "loading") return;
    state = "ready";
    modelHost.inert = false;
    clearTimeout(timer);
    modelHost.removeAttribute("aria-busy");
    if (toolbar) toolbar.hidden = false;
    if (loading) loading.hidden = true;
  });
  modelHost.addEventListener("model-error", () => fallback(text.failed));

  async function startModel() {
    if (state !== "idle") return;
    if (!supportsGraphics()) {
      fallback(text.unavailable, false);
      return;
    }
    state = "loading";
    // The full-size link remains available when the static preview is focused.
    if (modelIntro.contains(document.activeElement)) {
      modelIntro.addEventListener("focusout", () => {
        if (state !== "failed") modelIntro.hidden = true;
      }, {once: true});
    } else modelIntro.hidden = true;
    modelHost.hidden = false;
    modelHost.inert = true;
    modelHost.setAttribute("aria-busy", "true");
    if (loading) {
      loading.hidden = false;
      loading.textContent = text.loading;
    }
    timer = setTimeout(() => fallback(text.failed), 90000);
    try {
      await import("./interactive-model.js");
    } catch (error) {
      console.warn("Unable to start the model viewer.", error);
      fallback(text.failed);
    }
  }

  // A fresh document clears the failed module import and its listeners.
  retryButton?.addEventListener("click", () => window.location.reload());
  if ("IntersectionObserver" in window) {
    const nearViewer = new IntersectionObserver((entries, observer) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      void startModel();
    }, {rootMargin: "700px 0px"});
    nearViewer.observe(modelHost.closest(".interactive-model-figure"));
  } else {
    void startModel();
  }
}

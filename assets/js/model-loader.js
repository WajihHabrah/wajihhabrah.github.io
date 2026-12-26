// Keep the static preview until the visitor chooses to download the viewer and model.
const modelHost = document.getElementById("interactive-model");
const modelIntro = document.getElementById("model-intro");
const loadButton = document.getElementById("load-model");
const retryButton = document.getElementById("retry-model");
const modelMessage = document.getElementById("model-message");
const toolbar = document.querySelector(".model-toolbar");
const loading = document.getElementById("model-loading");
const isArabic = document.documentElement.lang.toLowerCase().startsWith("ar");
const isSwedish = document.documentElement.lang.toLowerCase().startsWith("sv");

if (modelHost && modelIntro && modelMessage && loadButton) {
  const text = isArabic ? {
    loading: "جارٍ تحميل النموذج ثلاثي الأبعاد…",
    unavailable: "العرض التفاعلي غير متاح في هذا المتصفح. يمكنك استعراض الصورة أو مشاهدة العرض العملي أعلاه.",
    failed: "تعذّر تحميل العرض التفاعلي. يمكنك إعادة المحاولة أو استعراض الصورة والعرض العملي.",
  } : isSwedish ? {
    loading: "Laddar 3D-modellen…",
    unavailable: "Den interaktiva visningen är inte tillgänglig i den här webbläsaren. Du kan utforska bilden eller se demonstrationen ovan.",
    failed: "Det gick inte att ladda den interaktiva visningen. Försök igen eller använd bilden och projektdemonstrationen.",
  } : {
    loading: "Loading 3D model…",
    unavailable: "The interactive view is unavailable in this browser. You can explore the image or watch the demonstration above.",
    failed: "The interactive view could not be loaded. Try again, or use the image and project demonstration.",
  };
  let timer;
  let state = "idle";

  function fallback(message, retryable = true) {
    const restoreFocus = modelHost.contains(document.activeElement) ||
      toolbar?.contains(document.activeElement) || document.activeElement === loadButton;
    clearTimeout(timer);
    state = "failed";
    modelHost.removeAttribute("aria-busy");
    modelHost.hidden = true;
    if (toolbar) toolbar.hidden = true;
    if (loading) loading.hidden = true;
    modelIntro.hidden = false;
    modelMessage.textContent = message;
    loadButton.hidden = true;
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
    clearTimeout(timer);
    modelHost.removeAttribute("aria-busy");
    if (toolbar) toolbar.hidden = false;
    if (loading) loading.hidden = true;
    // Keep focus with the viewer only if the reader hasn't already moved on.
    if (document.activeElement === modelHost) {
      modelHost.querySelector("canvas")?.focus({ preventScroll: true });
    }
  });
  modelHost.addEventListener("model-error", () => fallback(text.failed));

  async function startModel() {
    if (state !== "idle") return;
    if (!supportsGraphics()) {
      fallback(text.unavailable, false);
      return;
    }
    state = "loading";
    modelIntro.hidden = true;
    modelHost.hidden = false;
    modelHost.setAttribute("aria-busy", "true");
    if (loading) {
      loading.hidden = false;
      loading.textContent = text.loading;
    }
    modelHost.focus({ preventScroll: true });
    timer = setTimeout(() => fallback(text.failed), 90000);
    try {
      await import("./interactive-model.js");
    } catch (error) {
      console.warn("Unable to start the model viewer.", error);
      fallback(text.failed);
    }
  }

  // The viewer registers global listeners and runs once per module import.
  // Retry in a fresh document, consuming the request on that one reload only.
  retryButton?.addEventListener("click", () => {
    history.replaceState({ ...history.state, retryKneeModel: true }, "");
    window.location.reload();
  });
  if (history.state?.retryKneeModel) {
    const nextState = { ...history.state };
    delete nextState.retryKneeModel;
    history.replaceState(nextState, "");
    void startModel();
  } else {
    loadButton.hidden = false;
    loadButton.addEventListener("click", startModel);
  }
}

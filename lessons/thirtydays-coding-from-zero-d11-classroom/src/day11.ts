// Day 11's own material: the checks on the learner's index.html, and the small reporter that runs
// inside the preview so the deck can see what really happened when the learner clicks.

export type Check = "button" | "script";
export type Inspection = { ok: Record<Check, boolean>; found: Record<Check, string> } | null;

export const NULL_ERROR = "Cannot read properties of null (reading 'addEventListener')";

/** null when the paste does not look like an HTML page. */
export function inspectToggle(code: string): Inspection {
  if (!/<html|<body|<head/i.test(code)) return null;
  const doc = new DOMParser().parseFromString(code, "text/html");
  const button = doc.querySelector("header button#theme-toggle");
  const anyButton = doc.querySelector("button");
  const script = [...doc.querySelectorAll("script")].find((s) => s.getAttribute("src") === "script.js");
  // In order: the script comes after the button, and nothing in body follows it.
  const after = Boolean(script && button && button.compareDocumentPosition(script) & Node.DOCUMENT_POSITION_FOLLOWING);
  const last = Boolean(script && script.parentElement === doc.body && doc.body.lastElementChild === script);
  return {
    ok: { button: Boolean(button), script: after && last },
    found: {
      button: button ? "找到了 #theme-toggle" : anyButton ? `按钮的 id 是 ${anyButton.id || "（没写）"}` : "没有 button",
      script: !script ? "没有 <script src=\"script.js\">" : script.closest("head") ? "script 在 head 里" : !after ? "script 在按钮前面" : !last ? "script 后面还有别的内容" : "在 </body> 正上方"
    }
  };
}

/** Runs first inside the preview: reports errors and every click result to the slide. */
export const REPORTER = `<script>
window.addEventListener("error", function (e) { parent.postMessage({ deckDay11: "error", message: e.message }, "*"); });
document.addEventListener("click", function () {
  setTimeout(function () {
    var b = document.getElementById("theme-toggle");
    parent.postMessage({ deckDay11: "click", dark: document.body.classList.contains("dark"), label: b ? b.textContent : "" }, "*");
  }, 0);
}, true);
</script>`;

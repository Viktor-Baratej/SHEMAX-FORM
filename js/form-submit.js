import { form } from "./dom.js";
import { dict } from "./i18n-dict.js";
import { toast } from "./toast.js";
import { getLang } from "./helpers.js";

export function initSubmitDemo() {
  if (!form) return;

  form.addEventListener("submit", (e) => {
    if (form.action.endsWith("#")) {
      e.preventDefault();

      const t = dict[getLang()] || dict.en;
      toast({
        title: `✅ ${t.toast_saved_title}`,
        message: t.toast_saved_msg,
        type: "success",
      });
    }
  });
}

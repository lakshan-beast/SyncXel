import { useEffect } from "react";

export default function BuyMeACoffeeWidget() {
  useEffect(() => {
    const scriptId = "bmc-widget-script";
    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.setAttribute("data-name", "BMC-Widget");
    script.setAttribute("data-cfasync", "false");
    script.src = "https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js";
    // ඔයාගේ index.html එකේ තිබුණු data-id (BuyMeACoffee username) එක මෙතනට දාන්න:
    script.setAttribute("data-id", "lakshansandeepa");
    script.setAttribute(
      "data-description",
      "Support Syncxel Free UI Components!",
    );
    script.setAttribute(
      "data-message",
      "Enjoying the free React components? Support the library!",
    );
    script.setAttribute("data-color", "#F98B1D");
    script.setAttribute("data-position", "Right");
    script.setAttribute("data-x_margin", "18");
    script.setAttribute("data-y_margin", "18");
    script.async = true;

    script.onload = () => {
      window.dispatchEvent(new Event("DOMContentLoaded"));
    };

    document.body.appendChild(script);

    // වෙන page එකකට යද්දී floating button එක clean කරලා අයින් කරනවා
    return () => {
      const existingScript = document.getElementById(scriptId);
      if (existingScript) existingScript.remove();
      const bmcBtn = document.getElementById("bmc-wbtn");
      if (bmcBtn) bmcBtn.remove();
    };
  }, []);

  return null;
}

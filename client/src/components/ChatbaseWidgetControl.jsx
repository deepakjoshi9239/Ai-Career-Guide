import { useContext, useEffect } from "react";
import { AuthContext } from "../components/AuthProvider";

export default function ChatbaseWidgetControl() {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const scriptId = "dA9l2sj2nkJr07Vi5YYXN";
    if (user) {
      // Inject Chatbase script if not present
      if (!document.getElementById(scriptId)) {
        const script = document.createElement("script");
        script.src = "https://www.chatbase.co/embed.min.js";
        script.id = scriptId;
        script.domain = "www.chatbase.co";
        document.body.appendChild(script);
      }
    } else {
      // Remove Chatbase script and widget if present
      const script = document.getElementById(scriptId);
      if (script) script.remove();
      // Remove widget iframe if present
      const iframe = document.querySelector('iframe[src*="chatbase.co"]');
      if (iframe) iframe.remove();
    }
  }, [user]);

  return null;
}

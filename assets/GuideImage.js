import { r as React } from "./index-zxHCLM7o.js";

// Keep the fragment that identifies the selected point in an SVG map.
function retryUrl(src, attempt) {
  if (!attempt) return src;
  const url = new URL(src, document.baseURI);
  url.searchParams.set("retryImage", String(attempt));
  return url.href;
}

export function GuideImage({src, ...props}) {
  return React.createElement(ImageRequest, {key:src, src, ...props});
}

function ImageRequest({src, optional, ...props}) {
  const [attempt, setAttempt] = React.useState(0);
  const [failed, setFailed] = React.useState(false);
  const retry = () => {
    setFailed(false);
    setAttempt(n => n + 1);
  };
  React.useEffect(() => {
    if (!failed || attempt !== 0) return;
    const timer = setTimeout(retry, 450);
    return () => clearTimeout(timer);
  }, [failed, attempt]);
  if (failed) {
    if (optional) return null;
    return React.createElement("div", {className:"guide-image-error", role:"status"},
      attempt === 0 ? "Tentando abrir a imagem…" : "A imagem não carregou.",
      attempt > 0 && React.createElement("button", {type:"button", className:"button secondary", onClick:retry},
        "Tentar abrir a imagem de novo"));
  }
  return React.createElement("img", {...props, src:retryUrl(src, attempt), onError:() => setFailed(true)});
}

import {r as React,j as jsx,a as asset} from "./index-zxHCLM7o.js";
import {narrate} from './narration.js';

function ListenButton({text,audioUrl}) {
  const [playing,setPlaying] = React.useState(false);
  const [failed,setFailed] = React.useState(false);
  const cancel = React.useRef(null);
  React.useEffect(() => () => cancel.current?.(), [text,audioUrl]);
  function toggle() {
    if (playing) return cancel.current?.();
    setPlaying(true);
    setFailed(false);
    cancel.current = narrate([text], error => {
      setPlaying(false);
      setFailed(error);
    }, {url:audioUrl && asset(audioUrl)});
  }
  return jsx.jsxs(React.Fragment,{children:[
    jsx.jsx("button",{type:"button",className:"button secondary",onClick:toggle,children:playing?"Parar áudio":"♬ Ouvir"}),
    failed && jsx.jsx("p",{role:"status",children:"Não foi possível tocar o áudio. Confira a conexão e tente novamente."})
  ]});
}
export {ListenButton as L};

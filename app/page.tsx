import Image from "next/image";
import Frame from "./components/Frame"
import "./style.css";
import Achievements from "./contents/Achievements";
import Career from "./contents/Career";
import Products from "./contents/Products";
import Skills from "./contents/Skills";


export default function Home() {
  return (
    <div id="body">
      <Frame title="経歴" content={<Career />}/>
      <Frame title="スキル" content={<Skills />}/>
      <Frame title="作品" content={<Products />}/>
      <Frame title="その他の実績" content={<Achievements />}/>
    </div>
  );
}

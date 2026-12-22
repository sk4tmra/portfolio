import Image from "next/image";
import { withBasePath } from "../lib/withBasePath";


export default function Career() {
  return (
    <div className="content">
      <div className="flex flex-col items-center p-[10px]! gap-[10px]">
        <Image className="flex aspect-square w-[40vw] justify-center" src={withBasePath("/images/career.JPG")} width={1000} height={1000} alt="杉本侑翼の写真" />
        <p className="text-[28px]!">杉本侑翼</p>
        <p className="text-[12px]! text-center">近畿大学工業高等専門学校　在学<br />2006年6月生まれ</p>
      </div>
      <div className="p-[10px]!">
        <p className="text_body">
        　高専に在学中、スポーツクライミングの日本代表として活動しながらも情報オリンピックや数学オリンピックで本戦に出場するなど文武両道を実現している。文化祭ではunityのゲームやweb版学校周遊謎解きの制作も行なっていた。
        　卒業後はソフトウェアエンジニア業とクライミングのルート設計業務に携わる。(予定)
        </p>
      </div>
    </div>
  );
}
import Image from "next/image";
import LinkButton from "./LinkButton"
import type { cardType } from "../contents/Products";
import { withBasePath } from "../lib/withBasePath";

export default function Card(props: cardType) {
  return (
    <div className="card">
      <p className="text-[28px]! whitespace-pre-wrap text-center">
        {props.title}
      </p>
      {props.srcs.length>0
        ?
        <div className="flex p-[10px]! gap-[5%] justify-center">
          {
            props.srcs.map((src, i) => (
              <Image key={i} className="flex w-[35vw] h-auto justify-center" src={withBasePath(src)}  width={1000} height={1000} alt={`${props.title}の参考画像${i+1}`} />
            ))
          }
        </div>
        :
        <div />
      }
      <p className="text_body">
        {props.body}
      </p>
      {props.url ? <LinkButton url={props.url}/> : <div/>}
    </div>
  );
}

type linkButtonProps = {
  url: string,
}

export default function LinkButton({url}: linkButtonProps){
  return(
    <div className="bg-[#ffc4f7] px-[15px]! py-[10px]! rounded-[60px]">
      <a href={url} target="_blank" className="text-[20px]!" >覗いてみる→</a>
    </div>
  );
}
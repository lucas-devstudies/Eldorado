import Link from "next/link";
import CustomButton from "./custom_button";

export default function Topo(){
  return (
    <div className="flex justify-between items-center h-20 text-xl px-5 w-full bg-white nav">
      <img src="/logo.svg" className="w-30 flex"/>
      <div className="flex flex-row gap-10">
      <Link 
            href={'/'} 
            target="blank"
            rel="noopener noreferrer"
            className="text-lg"
            >Principal</Link>
      <Link 
            href={'/about/about'} 
            target="blank"
            rel="noopener noreferrer"
            className="text-lg"
            >Saber mais</Link>
      <CustomButton name={'Contratar'}/>
      </div>
    </div>
  )
}

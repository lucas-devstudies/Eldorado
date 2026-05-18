import CustomButton from "./custom_button";

export default function Topo(){
  return (
    <div className="flex justify-between items-center h-20 text-xl px-5 w-full bg-white nav">
      <img src="/logo.svg" className="w-30 flex"/>
      <CustomButton name={'Contratar'}/>
    </div>
  )
}

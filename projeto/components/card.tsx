import { Project } from "@/models/project";
import Image from "next/image";

function renderStyledDescription(text: string){
    return text.split('').map((char, index)=>{
        const shouldStyle = char !== ' ' && char !== '+';
        return (
            <span key={index} className={shouldStyle ? 'font-bold': ''}>
                {char}
            </span>
        );
    });
}

export default function Card(props:Project){
    return(
        <a className="flex card flex-col align-center justify-end bg-white w-full" href={props.link} target="_blank" rel="noopener noreferrer">
            <Image src={props.image} width={600} height={600} alt="" />
            <div className="mb-4 bg-white">
                <h2 className="px-2 w-full mb-3 mt-2 font-bold text-xl text-text">{props.name}</h2>
                <p className="px-2 select-none w-full">{renderStyledDescription(props.description)}</p>
            </div>
        </a>
    )
}
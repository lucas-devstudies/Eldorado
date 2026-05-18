import { Project } from "@/models/project";

export default function Card(props:Project){
    return(
        <div className="flex card flex-col align-center justify-end bg-white w-full">
            <img src={props.image} alt="" />
            <div className="mb-4 bg-white">
                <p className="px-2 w-full mb-3 mt-2 font-bold">{props.name}</p>
                <h2 className="px-2 select-none w-full">{props.description}</h2>
            </div>
        </div>
    )
}
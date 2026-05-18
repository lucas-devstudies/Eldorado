export default function CustomButton({name}:{name:string}){
    return(
        <div className="flex button bg-primary px-4 py-2 rounded-xl text-white text-base">
            {name}
        </div>
    )
}
export default function Footer(){
    return(
        <footer className="footer flex bg-black h-auto px-3 w-full py-4 flex-col sm:flex-row justify-center sm:justify-between gap-2 items-center">
            <div className="flex flex-col text-white items-center justify-center sm:items-start">
                <p className="opacity-60">Interessado em fazer contao?</p>
                <p>lucas.devstudies@gmail.com</p>
            </div>
            <div className="flex flex-col text-white items-center justify-center sm:items-end">
                <p className="opacity-60">@2026 todos os direitos reservados</p>
                <p>Feito por @lucas-devstudies</p>
            </div>
        </footer>
    )
}
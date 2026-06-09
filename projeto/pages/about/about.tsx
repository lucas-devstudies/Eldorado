import { experienceService } from "@/services/experienceService";
import { Experience } from "@/models/experience";
import Topo from "@/components/nav";

export default function AboutPage(){
    
  const experience = experienceService.getAll();

    return(
        <main className="flex items-center flex-col h-svh">
            <Topo></Topo>
            <section className="flex gap-2 w-full bg-gray h-auto mt-15 flex items-center flex-col w-full gap-3 pb-10 pt-5">
                <h2 className="font-bold py-3 text-xl">Sobre Mim</h2> 
                <div className="w-full max-w-5xl px-3 flex flex-col-reverse sm:flex-row w-1/2 gap-3">
                <div className="gap-5 flex flex-col">
                    <p>Me chamo Lucas Ferreira, tenho 23 anos e sou estudante de Engenharia de Software no IFAM – campus Parintins. Portador de escoliose congênita, sempre busco me desafiar e aprender coisas novas.</p>
                    <p>Sou desenhista, fã da cultura geek e bastante religioso. No tempo livre, maratono filmes, jogo e pratico programação competitiva. Faço parte da equipe 2 e Meio, bicampeã no Baixo Amazonas e finalista em duas competições nacionais.</p>
                    <p>Participei de competições de programação, pintura, xadrez e matemática, conquistando premiações em algumas delas, e elas me fizeram ter uma visão mais ampla sobre diversos cenários hoje.</p>
                </div>
                <div className="w-full sm:w-1/2 flex-shrink-0 flex items-center justify-center">
                    <img src="/foto.png" className="flex w-full h-full sm:max-h-80 object-cover rounded-xl" alt="" />
                </div>
                </div>
            </section>
            <section className="about bg-white h-auto flex items-center flex-col w-full max-w-5xl gap-3 px-3 mb-10 mt-2">
                <h2 className="font-bold text-xl mb-5">Premiações</h2>
                <div className="flex justify-center items-center w-full max-w-5xl flex-col gap-2">
                    <ul className="w-full">
                        <h3 className="font-bold text-text">Medalha de Ouro</h3>
                        <li>2° Lugar Torneio Posniak 2024</li>
                        <li>1° Lugar na seletiva IFAM 2024 - Primeira Fase</li>
                        <li>1° Lugar na Maratona SBC de Programação 2024 - Primeira Fase</li>
                        <li>1° Lugar na seletiva IFAM 2025 - Primeira Fase</li>
                        <li>1° Lugar na Maratona SBC de Programação 2025 - Primeira Fase</li>
                        <li>1° Lugar Torneio Posniak 2026</li>
                    </ul>
                    <ul className="w-full">
                        <h3 className="font-bold text-text">Medalha de Prata</h3>
                        <li>2º Lugar xadrez nos Jogos de interclasse do IFAM - 2017</li>
                    </ul>
                    <ul className="w-full">
                        <h3 className="font-bold text-text">Medalha de Bronze</h3>
                        <li>3° Lugar no concurso de Painéis do Colégio Batista de Parintins - 2015</li>
                        <li>3° Lugar xadrez nos jogos escolares de Parintins - 2018</li>
                        <li>3° Lugar xadrez em equipe nos jogos dos Institutos Federais do Amazonas - 2018</li>
                        <li>3° Lugar maratona de programação SNCT - 2024</li>
                        <li>5° Lugar Torneio Posniak 2025</li>
                        <li>7° Lugar Sênior Olímpiada de Informática de Parintins - 2025</li>
                    </ul>
                    <ul className="w-full">
                        <h3 className="font-bold text-text">Menção Honrosa</h3>
                        <li>Xadrez - Jogos escolares 2014</li>
                        <li>Concurso de Telas do Festival Folclórico de Parintins - 2015</li>
                        <li>Olimpíada de Matemática Financeira 2025.1 - Sênior</li>
                    </ul>
                </div>
            </section>
            <section className="footer flex bg-black h-auto px-3 w-full py-4 flex-col sm:flex-row justify-center sm:justify-between gap-2 items-center px-5">
                <div className="flex flex-col text-white items-start">
                    <p className="opacity-60">Interessado em fazer contao?</p>
                    <p>lucasfdasilva2002@gmail.com</p>
                </div>
                <div className="flex flex-col text-white items-end">
                    <p className="opacity-60">@2026 todos os direitos reservados</p>
                    <p>Feito por @lucas-devstudies</p>
                </div>
            </section>
        </main>
    )
}
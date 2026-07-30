import { experienceService } from "@/services/experienceService";
import { Experience } from "@/models/experience";
import Topo from "@/components/nav";
import Footer from "@/components/footer";
import Image from "next/image";

export default function AboutPage(){
    
  const experience = experienceService.getAll();

    return(
        <main className="flex items-center flex-col h-svh">
            <Topo></Topo>
            <section className="flex w-full bg-gray h-auto mt-15 items-center flex-col gap-3 pb-10 pt-5">
                <h2 className="font-bold py-3 text-xl text-primary">Sobre Mim</h2> 
                <div className="w-full max-w-5xl px-3 flex flex-col-reverse sm:flex-row gap-3">
                    <div className="gap-5 flex flex-col w-full">
                        <p>Me chamo Lucas Ferreira, tenho 24 anos e sou estudante de Engenharia de Software no IFAM &ndash; Campus Parintins. Sou portador de escoliose congênita e estou sempre buscando me desafiar a aprender coisas novas.</p>
                        <p>Sou desenhista, fã da cultura geek e bastante religioso. No tempo livre, gosto de maratonar filmes, jogar e praticar programação competitiva. Inclusive, faço parte da equipe Dois e Meio, bicampeã no Baixo Amazonas e finalista em duas competições nacionais.</p>
                        <p>Minha trajetória envolve participações e premiações em torneios de programação, pintura, xadrez e matemática. Essas experiências me proporcionaram uma visão muito mais ampla sobre diversos cenários do mercado e da vida.</p>
                    </div>
                    <div className="hidden w-full sm:flex sm:w-1/2 items-center justify-center">
                        <Image width={200} height={200} src="/foto.png" className="flex w-full h-full sm:max-h-80 object-cover rounded-xl" alt="" />
                    </div>
                </div>
            </section>
            <section className="about bg-white h-auto flex items-center flex-col w-full max-w-5xl gap-3 px-3 mb-10 mt-2">
                <h2 className="font-bold text-xl mb-5 text-primary">Premiações</h2>
                <div className="flex justify-center items-center w-full max-w-5xl flex-col gap-2">
                    <ul className="w-full">
                        <h3 className="font-bold text-text">Medalha de Ouro</h3>
                        <li>2° Lugar Torneio Posniak 2024</li>
                        <li>1° Lugar na seletiva IFAM 2024 - Primeira Fase</li>
                        <li>1° Lugar na Maratona SBC de Programação 2024 - Primeira Fase</li>
                        <li>1° Lugar na seletiva IFAM 2025 - Primeira Fase</li>
                        <li>1° Lugar na Maratona SBC de Programação 2025 - Primeira Fase</li>
                        <li>1° Lugar Torneio Iniciante Posniak 2026</li>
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
            <Footer></Footer>
        </main>
    )
}
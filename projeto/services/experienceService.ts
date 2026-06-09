import { Experience } from "@/models/experience";


const experience:Experience[]=[
    {id:1, enterprise:'Pré-Vestibular Antonio Neres',position:'Desenvolvedor Full-Stack', description:'Neste trabalho eu atuei como desenvolvedor da nova página da empresa que contou com uma landing page construída com Angular, Vercel, Bootstrap e SCSS.'},
    {id:2, enterprise:'IFAM - Campus Parintins',position:'Desenvolvedor Full-Stack', description:'Dentre as atribuições deste emprego, me cabia: desenvolver um site para a divulgação de pesquisas relacionadas ao projeto, postagens de dashboards com análise de doenças e a notícias, usando ferramentas como Angular, MySQL e Hostgator.'},
    {id:3, enterprise:'Samsung Ocara',position:'Mentor', description:'Dentre as atribuições deste emprego, me cabia: manter o ambiente limpo e arrumado, organizar conteúdos e notas de alunos, instalar aplicativos e realizar manutenções básicas nos equipamentos, verificar situações de alunos e auxiliar para sua permanência no curso, desenvolver projetos com alunos, auxiliar o professor e ministrar aulas para o ensino de ferramentas como Unity, Figma, Framer, Portal Apper e Bubble.'},
    {id:4, enterprise:'IFAM - Campus Parintins',position:'Desenvolvedor Arduino', description:'Bolsista de um projeto focado na criação de um sistema computacional de baixo custo para frango de corte, usando Arduino e Android Studio. Neste projeto trabalhei diretamente com o desenvolvimento com Arduino, onde desenvolvi em C# um sistema que era responsável por medir a temperatura e acionar um dispositivo de refrigeração, caso houvesse necessidade.'},
];

export const experienceService={

    getAll:(): Experience[]=>{
        return experience;
    }
}
import { Project } from "@/models/project"

const projects: Project[] = [
    {id:1, name:'Jogo do Píchu',description:'MySQL + Spring Boot + Angular + Figma',image:'/banner_pichu.png',link:'https://github.com/lucas-devstudies/jogo-do-pichu'},
    {id:2, name:'AquaGO!',description:'Node + Django + Angular + Figma',image:'/banner_aquago.png',link:'https://github.com/lucas-devstudies/navega-amazonas'},
    {id:3, name:'PokeLanche',description:'FastAPI + Python + Angular + Figma',image:'/banner_pokelanche.png',link:'https://github.com/lucas-devstudies/pokelanche'},
];

export const projectService = {

    getAll:(): Project[]=>{
        return projects;
    }
};
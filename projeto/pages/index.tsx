import Topo from "../components/nav";
import Card from "../components/card";
import CustomButton from "@/components/custom_button";
import { projectService } from "@/services/projectService";
import { Project } from "@/models/project";
import { Experience } from "@/models/experience";
import Link from "next/link";
import { experienceService } from "@/services/experienceService";


export default function Home() {
  const experience = experienceService.getAll();  
  const projetos = projectService.getAll();
  
  return (
    <main className="flex items-center flex-col h-auto">
      <Topo/>
      <section className="flex items-center flex-col w-full max-w-5xl gap-3 px-3 mb-10 mt-15">  
        <h1 className="font-bold text-xl mt-10">Lucas Ferreira</h1>
        <h2 className="font-bold text-xl mt-2 text-justify"><span className="text-primary">UI/UX Designer</span> &amp; Full Stack Developer</h2>
        <p>Sou natural de Parintins, uma cidade marcada por forte identidade cultural, onde a criatividade faz parte do cotidiano. Nesse ambiente, desenvolvi meu interesse por arte e com tecnologia.</p>
        <p>Encontrei no desenvolvimento de software uma nova forma de expressão, criando soluções com código bem estruturado, interfaces intuitivas e foco na experiência do usuário. Vejo na tecnologia a oportunidade de unir o universo geek, minha bagagem cultural e minha paixão por arte, como forma de me destacar e gerar valor.</p>
        <Link href="/about/about" passHref>
          <CustomButton name="Saber mais"/>
        </Link>
      </section>
      <section className="flex gap-2 w-full bg-gray items-center justify-center py-2 h-auto flex-col pbe-5 ">
        <h2 className="font-bold py-3 text-xl">Projetos Recentes</h2>
        <div className="flex justify-center items-center w-full max-w-5xl flex-col gap-2 sm:flex-row sm:justify-between mx-40">
          {
            projetos.map((e:Project)=>{
              return(
                <Card
                  key={e.id}
                  id={e.id}
                  name={e.name}
                  description={e.description}
                  image={e.image}
                  link={e.link}/>
              )
            })
          }
        </div>
      </section>
      <section className="about bg-white h-auto flex items-center flex-col w-full max-w-5xl gap-3 px-3 mb-10 mt-15">
          <h2 className="font-bold text-xl">Experiência Profissional</h2>
          {
          experience.map((e:Experience, index:number)=>{
              return (
              <div key={e.id || index} className="">
                  <h2 className="font-bold text-lg text-text">{e.enterprise}</h2>
                  <h4 className="font-bold">{e.position}</h4>
                  <p>{e.description}</p>
              </div>
              )
          })
          }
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
  );
}

"use client";

import Image from "next/image";
import { App } from "@/Context/AppsContext";
import { useContext } from "react";
import { AppsContext } from "@/Context/AppsContext";

import {
  CircleUser,
  ListCheck,
  IdCardLanyard,
  FileCog,
  FilePen,
  Landmark,
  HandCoins,
  BanknoteArrowUp,
  ChartNoAxesCombined,
} from "lucide-react";

const apps: App[] = [
  {
    id: 1,
    name: "Social",
    icon: <CircleUser />,
    url: "https://www.onyxerp.com.br/Social/",
    description: "Gerenciamento de cadastros de pessoas do RPPS",
  },
  {
    id: 2,
    name: "Recad",
    icon: <ListCheck />,
    url: "https://www.onyxerp.com.br/Recad/",
    description: "Tratamento e higienização de Cadastros do Censo Previdenciário",
  },
  {
    id: 3,
    name: "Cadastro",
    icon: <IdCardLanyard />,
    url: "https://www.onyxerp.com.br/Cadastro/",
    description: "Cadastro de pessoas do RPPS (Uso exclusivo de Guarulhos)",
  },
  {
    id: 4,
    name: "Flowdocs",
    icon: <FileCog />,
    url: "/flowdocs",
    description: "Gestão de documentos e fluxos para prefeitura",
  },
  {
    id: 5,
    name: "Processos",
    icon: <FilePen />,
    url: "https://www.onyxerp.com.br/Processos/",
    description: "Gestão de processos, simulações de benefícios e parametrização de leis",
  },
  {
    id: 6,
    name: "Conselho",
    icon: <Landmark />,
    url: "https://www.onyxerp.com.br/Conselho/",
    description: "Gestão de conselhos e órgãos",
  },
  {
    id: 7,
    name: "Fopag",
    icon: <HandCoins />,
    url: "/fopag",
    description: "Gestão de folhas de pagamento através do Sistema SIP 7.0 da Fiorilli",
  },
  {
    id: 8,
    name: "GIR",
    icon: <BanknoteArrowUp />,
    url: "https://www.onyxerp.com.br/Gir/",
    description: "Gestão de Guias de Recolhimento, tratamento e leitura de dados com IA",
  },
  {
    id: 9,
    name: "SGM",
    icon: <ChartNoAxesCombined />,
    url: "https://www.onyxerp.com.br/SGM/",
    description: "Sistemas de Gestão Municipal para prefeituras e órgãos públicos",
  },
];

const List = () => {
  const { setApps } = useContext(AppsContext);

  return (
    <div>
      <div className="flex gap-4 w-full overflow-x-auto py-4 scrollbar-none">
        {apps.map((app) => (
          <a
            key={`app-${app.id}`}
            href={app.url}
            className="flex flex-col gap-2 items-center shrink-0"
            onMouseOver={() => {
              setApps({
                name: app.name,
                description: app.description,
              });
            }}
          >
            <div className="flex-1 rounded-full border border-white p-2">
              {typeof app.icon === "string" ? (
                <Image src={app.icon} alt={app.name} width={50} height={50} />
              ) : (
                <div className="w-12 h-12 flex items-center justify-center">
                  {app.icon}
                </div>
              )}
            </div>
            <span className="text-sm font-medium text-center">{app.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default List;


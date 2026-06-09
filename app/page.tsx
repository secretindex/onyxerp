import Image from "next/image";
import List from "../components/List";
import Description from "../components/Description";

export default function Home() {
  return (
    <>
      <section className="flex flex-col flex-1 overflow-y-auto gap-2 w-full">
        <div className="flex flex-col gap-1">
          <h2 className="text-md font-semibold">
            Conheça as nossas aplicações e saiba o que elas podem fazer por você
          </h2>
        </div>
        {/* Fazer uma seção com os círculos + logo dos aplicativos e botar em fileira. Se tiver muitos, ter a opção de scroll */}
        <List />
      </section>
      <section className="flex flex-col gap-2">
        <Description />
      </section>
      <footer className="w-full mt-4">
        <p className="text-xs text-gray-400 text-center">
          © {new Date().getFullYear()} OnyxERP. Todos os direitos reservados.
        </p>
      </footer>

    </>
  );
}

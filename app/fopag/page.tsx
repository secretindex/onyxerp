const Fopag = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold text-center">Folha de Pagamento</h1>
      <a href="" target="_blank" rel="noopener noreferrer">
        <div className="flex flex-col gap-2 w-full items-center">
          <label htmlFor="fopag" className="text-sm text-gray-300">Selecione o município:</label>
          <select id="fopag" className="border border-gray-300 rounded-md px-4 py-2">
            <option value="https://www.onyxerp.com.br/Fopag/">BRA Tecnologia</option>
            <option value="">Craíbas, AL</option>
            <option value="">Boca da Mata, AL</option>
            <option value="">Messias, AL</option>
          </select>
        </div>
      </a>
    </div>
  );
};

export default Fopag;
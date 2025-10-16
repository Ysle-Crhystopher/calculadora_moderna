import { useState } from "react"
import { evaluate } from "mathjs"
export function Calculator() {
    const [input, setInput] = useState("");
    const [result, setResult] = useState("");

    const buttonClassName = "justify-center items-center";
    const hoverClassName = "hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"

    const handleCalculate = () => {
        try {
            //checar se nao foi enviado nada
            if (!input) return;
            setResult(evaluate(input).toString());
        }

        catch (err) {
            setResult("Erro");
        }
    };

    //funcao que mostr valor na tela
    const handleClick = (val) => setInput(input + val);
    
    //funcao que limpa o display inteiro
    const handleClear = () => {  
        setInput("")
        setResult("")
    };

     const handleClearcr = () => {  
        setResult("")
    };

    return (
        <div className="grid shadow-md- w-[360px] text-2xl font-bold">

            {/* Estrutura Display */}

            <div className="bg-[#CCD5AE] text-white min-h-[180px] grow flex
        flox-col justify-end items-end p-8 gap-4">
                    <span className="flex w-fitjustify-self-end text-xl">{input}
                    </span>
                    <div className="flex justify-between w-full items-center text-
        5xl">
                    <span>=</span>
                    <span className="flex h-fit">{result}</span>
                </div>
            </div>

            {/* Estrutura dos Botões */}
            <div className="bg-white grow h-[480px] grid grid-cols-4">

                {/* Botão Limpar */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                onClick={handleClear}
                >
                    C
                </button>
                {/* Botão Cr */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={handleClearcr}
                >
                    CR
                </button>

                {/* Botão + */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("+")}
                >
                    +
                </button>

                {/* Botão - */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("-")}
                >
                    -
                </button>

                {/* Botão 7 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("7")}
                >
                    7

                </button>

                {/* Botão 8 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("8")}
                >
                    8
                </button>

                {/* Botão 9 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("9")}
                >
                    9
                </button>

                {/* Botão / */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("/")}
                >
                    /

                </button>

                {/* Botão 6 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("6")}
                >
                    6
                </button>

                {/* Botão 5 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("5")}
                >
                    5
                </button>

                {/* Botão 4 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("4")}
                >
                    4
                </button>

                {/* Botão * */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                onClick={() => handleClick("*")}
                >
                    *

                </button>

                {/* Botão 3 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("3")}
                >
                    3
                </button>

                {/* Botão 2 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("2")}
                >
                    2
                </button>

                {/* Botão 1 */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleClick("1")}
                >
                    1
                </button>

                {/* Botão = */}
                <button
                    className={`${buttonClassName} ${hoverClassName} text-sm bg-[#FEFAE0]`}
                    onClick={() => handleCalculate()}
                >
                    =
                </button>
            </div>
        </div>
    );
}

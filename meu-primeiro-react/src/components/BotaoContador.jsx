import { useState } from "react";

function BotaoContador() {
    const [contador, setContador] = useState(0)
    return (
        <>
        <p>Valor: {contador}</p>
        <botao>
            <button onClick={() => setContador(contador + 1)}> Clique aqui para aumentar </button>
            <button onClick={() => setContador(contador -1)}> Clique aqui para diminuir </button>
            <button onClick={() => setContador(contador - contador)}> Clique aqui para resetar </button>
        </botao>
        </>
    )
}
export default BotaoContador;   
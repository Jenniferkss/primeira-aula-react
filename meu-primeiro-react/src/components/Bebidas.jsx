function Bebidas() {
    const bebidas = [{id: 1, nome:"Latinha", preco:8.0},{id:2,nome:"Suco Natural", preco:12.0},{id: 3, nome:"Fanta", preco:8.0}]

    return (
        <ul>
{bebidas.map((bebidas) => <li key={bebidas.id}> {bebidas.nome} - R$ {bebidas.preco.toFixed(2)}</li>
)}
        </ul>
    )
}
export default Bebidas
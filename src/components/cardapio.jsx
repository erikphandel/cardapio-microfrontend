export default function Cardapio() {
    const items = ["Lasanha à bolonhesa", "Pizza Margherita", "Salada Caesar", "Sopa de Legumes", "Frango Grelhado com Arroz", "Peixe Assado com Batatas", "Macarrão ao Pesto", "Hambúrguer Artesanal", "Tacos Mexicanos", "Risoto de Cogumelos"];
    return (
        <div>
            <h1>Cardápio</h1>
            <ul>
                {items.map((item) => (
                    <li key={item}>{item}
                        <button onClick={() => {
                            window.dispatchEvent(new CustomEvent('adicionarItem', { detail: item }));
                        }}>Adicionar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
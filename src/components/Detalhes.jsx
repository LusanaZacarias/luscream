function Detalhes() {
    return (
        <div class="sale-detail">
            <span>Detalhes</span>
            <div class="detail d-1">
                <h5>Pedido nr:</h5>
                <span>345687</span>
            </div>
            <div class="detail d-2">
                <h5>Total de items:</h5>
                <span class="qtd">7</span>
            </div>
            <div class="detail d-3">
                <h5>Total á pagar:</h5>
                <span class="price">347.00 MT</span>
            </div>
            <div class="sale-btn">
                <button>Fazer pedido</button>
            </div>
        </div>
    );
}

export default Detalhes
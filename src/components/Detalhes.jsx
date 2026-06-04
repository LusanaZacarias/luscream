import { useEffect, useState } from "react";

function Detalhes() {

    const [detalhe, setDetalhe] = useState([])
        useEffect(() => {
        fetch("http://localhost:5000/pedido", {
            method: "GET",
            headers: {
            'Content-type': 'application/json'
            }
        })
            .then((resp) => resp.json())
            .then((data) => {
            setDetalhe(data)
            })
            .catch((err) => console.log(err))
        },[])

    return (

        detalhe.map((detail)=>(
        <div class="sale-detail">
            <span>Detalhes</span>
            <div class="detail d-1">
                <h5>Pedido nr:</h5>
                <span>{detail.id}</span>
            </div>
            <div class="detail d-2">
                <h5>Total de sorvetes:</h5>
                <span class="qtd">{detail.totalqtd}</span>
            </div>
            <div class="detail d-3">
                <h5>Total á pagar:</h5>
                <span class="price">{detail.totalpagamento} MT</span>
            </div>
            <div class="sale-btn">
                <button>Fazer pedido</button>
            </div>
        </div>
        ))
    );
}

export default Detalhes
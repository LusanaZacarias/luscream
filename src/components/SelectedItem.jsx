import { useEffect, useState } from "react";
import Recipientes from "./Recipientes";
import Sabores from "./Sabores";

function SelectedItem() {

  const [selected, setSelected] = useState([])
  let [qtd, setQtd] = useState(1)
  useEffect(() => {
    fetch("http://localhost:5000/montagem", {
      method: "GET",
      headers: {
        'Content-type': 'application/json'
      }
    })
      .then((resp) => resp.json())
      .then((data) => {
        setSelected(data)
      })
      .catch((err) => console.log(err))
  },[])

    return (
      selected.map((sel) => (

        <div class="category c-1">
              <div class="category-header">
                <span>Sorvete {sel.id}</span>
              </div>
              <div class="category-desc">
                <div class="item-img">
                  <img src={sel.thumb} alt="" />
                </div>
                <div class="item-desc">
                  <div class="select-sabor">
                    <div class="select-sabor-header">
                      <span>Sabor</span>
                    </div>
                    <Sabores/>
                  </div>
                  <div class="select-qtd">
                    <div class="select-sabor-header">
                      <span>Quantidade</span>
                    </div>
                    <div class="quantidade">
                      <div class="qtd-btn qtd-mais"><span>-</span></div>
                      <div class="qtd"><span>{qtd}</span></div>
                      <div class="qtd-btn qtd-menos"><span>+</span></div>
                    </div>
                  </div>
                </div>
              <Recipientes/>
              </div>
            </div>
      ))
    );
}

export default SelectedItem
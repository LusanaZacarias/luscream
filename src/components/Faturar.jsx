import Detalhes from "./Detalhes";
import ItemThumb from "./ItemThumb";

function Faturar() {
    return (
      <div class="card card-3">
        <div class="card-header">
          <img src="./src/assets/icons/ice-cream-van.png" alt="" />
          <h3>Fazer Pedido</h3>
        </div>
        <div class="card-menu">
          <div class="category c-1">
            <div class="category-header">
              <span>Items</span>
            </div>
            <div class="category-desc">
              <ItemThumb/>  
            </div>
        <Detalhes/>
          </div>
        </div>
      </div>
    );
}

export default Faturar
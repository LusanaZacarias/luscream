import Categorias from "./Categorias";

function Sorvetes() {
  
    return (
        <div class="card card-1">
          <div class="card-header">
            <img src="./src/assets/icons/ice-cream-6.png" alt="" />
            <h3>Sorvetes</h3>
          </div>
          <div class="card-menu">
            <Categorias/>
          </div>
        </div>
    );
}

export default Sorvetes
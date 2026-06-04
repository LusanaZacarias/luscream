import SelectedItem from "./SelectedItem";

function Personalizar() {
    return (
       <div class="card card-2">
          <div class="card-header">
            <img src="./src/assets/icons/ice-cream-1.png" alt="" />
            <h3>Personalizar</h3>
          </div>
          <div class="card-menu">
            <SelectedItem/>
          </div>
        </div> 
    );
}

export default Personalizar
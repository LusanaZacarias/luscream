import { useState } from "react";
import Sorvetes from "./components/Sorvetes";
import Personalizar from "./components/Personalizar";
import Faturar from "./components/Faturar";

function App() {
  const [message, setMessage] = useState('Olá Mundo!');
   
  return (
    
    <div id="body">
      <div class="logo">
        <img src="./src/assets/icons/ice-cream-3.png" alt="logo" />
        <h1>LusCream</h1>
      </div>  
      <div class="carrosel">
        <Sorvetes/>
        <Personalizar/>
        <Faturar/>
      </div>       
    </div>

  
  );
}

export default App
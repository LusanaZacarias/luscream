import { useEffect, useState } from "react";

function Sabores() {

    const [sabor, setSabor] = useState([])
      useEffect(() => {
        fetch("http://localhost:5000/sabor", {
          method: "GET",
          headers: {
            'Content-type': 'application/json'
          }
        })
          .then((resp) => resp.json())
          .then((data) => {
            setSabor(data)
          })
          .catch((err) => console.log(err))
      },[])
    
    return (
        <div class="tipo-sabor">
            {sabor.map((s) =>(
                <div class={s.tipo}></div>
            ))
            }
        </div>
    );
}

export default Sabores
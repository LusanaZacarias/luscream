import { useEffect, useState } from "react";
import Items from "./Items";

function Categorias() {

  const [categorias, setCategoria] = useState([])
  useEffect(() => {
    fetch("http://localhost:5000/categorias", {
      method: "GET",
      headers: {
        'Content-type': 'application/json'
      }
    })
      .then((resp) => resp.json())
      .then((data) => {
        setCategoria(data)
      })
      .catch((err) => console.log(err))
  },[])

    return (
      categorias.map((cat) => (

        <div class="category c-1">
          <div class="category-header">
            <span>{cat.desc}</span>
          </div>
          <div class="category-desc">
            <Items idcategoria={cat.id}/>
          </div>
        </div>

      ))
    );
}

export default Categorias
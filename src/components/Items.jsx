import { useEffect, useState } from "react";

function Items({idcategoria}) {

    const [items, setItems] = useState([])
      useEffect(() => {
        fetch("http://localhost:5000/produtos", {
          method: "GET",
          headers: {
            'Content-type': 'application/json'
          }
        })
          .then((resp) => resp.json())
          .then((data) => {
            setItems(data)
          })
          .catch((err) => console.log(err))
      },[])
     
        return (
            items.map((item) => (
                <div class="category-item c-item-1">
                    <img src={item.thumb} alt="" />
                    <div class="item-price">
                        <span>{item.preco}MT</span>
                    </div>
                </div>
                
            ))
        );
}

export default Items
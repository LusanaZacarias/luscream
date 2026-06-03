import { useState } from "react";

function App() {
  const [message, setMessage] = useState('Olá Mundo!');
   
  return (
    
    <div id="body">
      <div class="logo">
        <img src="./src/assets/icons/ice-cream-3.png" alt="logo" />
        <h1>LusCream</h1>
      </div>  
      <div class="carrosel">
        <div class="card card-1">
          <div class="card-header">
            <img src="./src/assets/icons/ice-cream-6.png" alt="" />
            <h3>Sorvetes</h3>
          </div>
          <div class="card-menu">
            <div class="category c-1">
              <div class="category-header">
                <span>Mini</span>
              </div>
              <div class="category-desc">
                <div class="category-item c-item-1">
                  <img src="./src/assets/icons/srvt-4.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-2">
                  <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-3">
                  <img src="./src/assets/icons/srvt-4.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="category c-2">
              <div class="category-header">
                <span>Mini Plus</span>
              </div>
              <div class="category-desc">
                <div class="category-item c-item-1">
                  <img src="./src/assets/icons/srvt-3.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-2">
                  <img src="./src/assets/icons/srvt-2.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-3">
                  <img src="./src/assets/icons/srvt-6.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="category c-3">
              <div class="category-header">
                <span>Medium</span>
              </div>
              <div class="category-desc">
                <div class="category-item c-item-1">
                  <img src="./src/assets/icons/srvt-1.avif" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-2">
                  <img src="./src/assets/icons/srvt-7.webp" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
                <div class="category-item c-item-2">
                  <img src="./src/assets/icons/srvt-3.jpg" alt="" />
                  <div class="item-price">
                    <span>100 MT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="card card-2">
          <div class="card-header">
            <img src="./src/assets/icons/ice-cream-1.png" alt="" />
            <h3>Personalizar</h3>
          </div>
          <div class="card-menu">
            <div class="category c-1">
              <div class="category-header">
                <span>Mini Plus</span>
              </div>
              <div class="category-desc">
                <div class="item-img">
                  <img src="./src/assets/icons/srvt-3.jpg" alt="" />
                </div>
                <div class="item-desc">
                  <div class="select-sabor">
                    <div class="select-sabor-header">
                      <span>Sabor</span>
                    </div>
                    <div class="tipo-sabor">
                      <div class="sabor-1"></div>
                      <div class="sabor-2"></div>
                      <div class="sabor-3"></div>
                      <div class="sabor-4"></div>
                    </div>
                  </div>
                  <div class="select-qtd">
                    <div class="select-sabor-header">
                      <span>Quantidade</span>
                    </div>
                    <div class="quantidade">
                      <div class="qtd-btn qtd-mais"><span>+</span></div>
                      <div class="qtd"><span>2</span></div>
                      <div class="qtd-btn qtd-menos"><span>-</span></div>
                    </div>
                  </div>
                </div>
              <div class="category-conteiner">
                  <div class="container cont-1 activ"><i class="fa-solid fa-glass-water"></i></div>
                  <div class="container cont-2"><i class="fa-solid fa-ice-cream"></i></div>
              </div>
              </div>
            </div>
            <div class="category c-2">
              <div class="category-header">
                <span>Mini</span>
              </div>
              <div class="category-desc">
                <div class="item-img">
                  <img src="./src/assets/icons/srvt-6.jpg" alt="" />
                </div>
                <div class="item-desc">
                  <div class="select-sabor">
                    <div class="select-sabor-header">
                      <span>Sabor</span>
                    </div>
                    <div class="tipo-sabor">
                      <div class="sabor-1"></div>
                      <div class="sabor-2"></div>
                      <div class="sabor-3"></div>
                      <div class="sabor-4"></div>
                    </div>
                  </div>
                  <div class="select-qtd">
                    <div class="select-sabor-header">
                      <span>Quantidade</span>
                    </div>
                    <div class="quantidade">
                      <div class="qtd-btn qtd-mais"><span>+</span></div>
                      <div class="qtd"><span>3</span></div>
                      <div class="qtd-btn qtd-menos"><span>-</span></div>
                    </div>
                  </div>
                </div>
              <div class="category-conteiner">
                  <div class="container cont-1"><i class="fa-solid fa-glass-water"></i></div>
                  <div class="container cont-2 activ"><i class="fa-solid fa-ice-cream"></i></div>
              </div>
              </div>
            </div>
            <div class="category c-3">
              <div class="category-header">
                <span>Mega</span>
              </div>
              <div class="category-desc">
                <div class="item-img">
                  <img src="./src/assets/icons/srvt-7.webp" alt="" />
                </div>
                <div class="item-desc">
                  <div class="select-sabor">
                    <div class="select-sabor-header">
                      <span>Sabor</span>
                    </div>
                    <div class="tipo-sabor">
                      <div class="sabor-1"></div>
                      <div class="sabor-2"></div>
                      <div class="sabor-3"></div>
                      <div class="sabor-4"></div>
                    </div>
                  </div>
                  <div class="select-qtd">
                    <div class="select-sabor-header">
                      <span>Quantidade</span>
                    </div>
                    <div class="quantidade">
                      <div class="qtd-btn qtd-mais"><span>+</span></div>
                      <div class="qtd"><span>1</span></div>
                      <div class="qtd-btn qtd-menos"><span>-</span></div>
                    </div>
                  </div>
                </div>
              <div class="category-conteiner">
                  <div class="container cont-1 activ"><i class="fa-solid fa-glass-water"></i></div>
                  <div class="container cont-2"><i class="fa-solid fa-ice-cream"></i></div>
              </div>
              </div>
            </div>
          </div>
        </div>
        <div class="card card-3">
          <div class="card-header">
            <img src="./src/assets/icons/ice-cream-van.png" alt="" />
            <h3>Faturar</h3>
          </div>
          <div class="card-menu">
            <div class="category c-1">
              <div class="category-header">
                <span>Items</span>
              </div>
              <div class="category-desc">
                <div class="category-item c-item-1">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
                <div class="category-item c-item-2">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
                <div class="category-item c-item-3">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
                <div class="category-item c-item-3">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
                <div class="category-item c-item-3">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
                <div class="category-item c-item-3">
                    <img src="./src/assets/icons/srvt-5.jpg" alt="" />
                </div>
              </div>
              <div class="sale-detail">
                <span>Detalhes</span>
                <div class="detail d-1">
                  <h5>Pedido nr:</h5>
                  <span>345687</span>
                </div>
                <div class="detail d-2">
                  <h5>Total de items:</h5>
                  <span>7</span>
                </div>
                <div class="detail d-3">
                  <h5>Total á pagar:</h5>
                  <span>347</span>
                </div>
              </div>
              <div class="sale-btn">
                <button>Fazer pedido</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      {/* <h1>{message}</h1>
      <button onClick={
        ()=>{
          setMessage('Foi clicado');
        }
      }>Mudar Texto</button> */}
       
    </div>

  
  );
}

export default App

let titulo = document.createElement("h1");

titulo.id = "titulo";
titulo.innerText = "Loja de hamburguers";

let body = document.querySelector("body");

body.appendChild(titulo);

let produto = document.createElement("div");

produto.innerHTML = `
  <div>
    <h2>X-Salada</h2>
    <img src="https://i.ytimg.com/vi/zlZEDtopR8Q/hqdefault.jpg" alt="x-salada">
    <p>Pão com hamburguer, alface, tomate e queijo mussarela.</p>
    <p id="preco-x-salada">R$ 14.90</p>
  </div>
`;

body.appendChild(produto)
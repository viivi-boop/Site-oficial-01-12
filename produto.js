document.addEventListener("DOMContentLoaded", () => {

    const listaCarrinho = document.getElementById("listaCarrinho") || document.getElementById("itensCarrinho");
    const total = document.getElementById("total") || document.getElementById("totalCarrinho");
    const contador = document.getElementById("contador");

    const carrinhoDiv = document.getElementById("carrinho");
    const abrirCarrinho = document.getElementById("abrirCarrinho");
    const fecharCarrinho = document.getElementById("fecharCarrinho");

    let carrinho = []; // itens
    let totalValor = 0;

    /* ===============================
         ABRIR e FECHAR CARRINHO
    ================================ */

    if (abrirCarrinho) {
        abrirCarrinho.addEventListener("click", () => {
            carrinhoDiv.style.display =
                carrinhoDiv.style.display === "block" ? "none" : "block";
        });
    }

    if (fecharCarrinho) {
        fecharCarrinho.addEventListener("click", () => {
            carrinhoDiv.style.display = "none";
        });
    }

    /* ===============================
         FUNÇÃO PÚBLICA: ADICIONAR ITEM
    ================================ */

    window.addCarrinho = function(nome, preco) {
        carrinho.push({ nome, preco });
        totalValor += preco;

        atualizarCarrinho();
    };

    /* ===============================
         REMOVER ITEM
    ================================ */

    function removerItem(index) {
        totalValor -= carrinho[index].preco;
        carrinho.splice(index, 1);
        atualizarCarrinho();
    }

    /* ===============================
         ATUALIZAR LISTA NA TELA
    ================================ */

    function atualizarCarrinho() {
        listaCarrinho.innerHTML = "";

        carrinho.forEach((item, index) => {
            const li = document.createElement("li");

            li.innerHTML = `
                <span>${item.nome} - R$ ${item.preco.toFixed(2)}</span>
                <button class="remover" data-index="${index}">✖</button>
            `;

            listaCarrinho.appendChild(li);
        });

        if (contador) contador.textContent = carrinho.length;

        if (total) total.textContent = totalValor.toFixed(2);
    }

    /* ===============================
         CLIQUE PARA REMOVER ITEM
    ================================ */

    listaCarrinho.addEventListener("click", (e) => {
        if (e.target.classList.contains("remover")) {
            const index = e.target.getAttribute("data-index");
            removerItem(index);
        }
    });

});


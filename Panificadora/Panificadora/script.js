let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("form-produto");
const tabela = document.getElementById("tabela-produtos");
const busca = document.getElementById("busca");

function salvarDados() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function atualizarTabela() {
    tabela.innerHTML = "";

    const filtro = busca.value.toLowerCase();

    produtos.forEach((produto, index) => {
        if (produto.nome.toLowerCase().includes(filtro)) {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.unidade}</td>
                <td>${produto.categoria}</td>
                <td>
                    <button class="acao adicionar" onclick="alterarQuantidade(${index}, 1)">+</button>
                    <button class="acao remover" onclick="alterarQuantidade(${index}, -1)">-</button>
                    <button class="acao remover" onclick="removerProduto(${index})">Excluir</button>
                </td>
            `;

            tabela.appendChild(tr);
        }
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const quantidade = parseInt(document.getElementById("quantidade").value);
    const unidade = document.getElementById("unidade").value;
    const categoria = document.getElementById("categoria").value;

    const novoProduto = {
        nome,
        quantidade,
        unidade,
        categoria
    };

    produtos.push(novoProduto);

    salvarDados();
    atualizarTabela();

    form.reset();
});

function alterarQuantidade(index, valor){
    produtos[index].quantidade += valor;

    if (produtos[index].quantidade < 0) {   
        produtos[index].quantidade = 0;
    }

    salvarDados();
    atualizarTabela();
}

function removerProduto(index) {
    produtos.splice(index, 1);
    salvarDados();
    atualizarTabela();
}

busca.addEventListener("input", atualizarTabela);

atualizarTabela();


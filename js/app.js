limpar()

function adicionar(){
    let produto = document.getElementById("produto").value;
    let quantidade = parseInt(document.getElementById("quantidade").value);

    if (!quantidade || quantidade <= 0) {
    alert("Informe uma quantidade válida.");
    return;
    }

    let partesProduto = produto.split("- R$");
    let nomeProduto = partesProduto[0].trim();
    let precoProduto = parseFloat(partesProduto[1]);

    let subtotal = precoProduto * quantidade;

    adicionarProdutoNaLista(nomeProduto, quantidade, subtotal);
    atualizarTotal(subtotal);   
    limparCampos();

}


function adicionarProdutoNaLista(nomeProduto, quantidade, subtotal) {
    let listaProdutos = document.getElementById("lista-produtos");

    listaProdutos.innerHTML += `<section class="carrinho__produtos__produto">
        <span class="texto-azul">${quantidade}x</span>
        ${nomeProduto}
        <span class="texto-azul">R$ ${subtotal.toFixed(2)}</span>
        </section>`;
}

function atualizarTotal(subtotal) {   
    let totalCarrinho = document.getElementById("valor-total");

    let textoTotal = totalCarrinho.textContent;
    let totalAtual = parseFloat(textoTotal.replace("R$", "").trim());
    let novoTotal = totalAtual + subtotal;

    totalCarrinho.textContent = `R$ ${novoTotal.toFixed(2)}`;
}     

function limparCampos() {
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = 0;
} 

function limpar(){
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = 0;
    document.getElementById("lista-produtos").textContent = "";
    document.getElementById("valor-total").textContent = "R$ 0.00";
}
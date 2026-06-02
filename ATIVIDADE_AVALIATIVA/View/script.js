// SELECIONANDO O FORMULARIO E A LISTA 
const form = document.getElementById('formProduto');
const lista = document.getElementById('listaCalcados');

// ARRAY PARA ARMAZENAR OS PRODUTOS
let carrinho = [];

// ENVIO DO FORMULÁRIO
form.addEventListener('submit', function(event){
    event.preventDefault(); 
})

//PEGA OS VALORES DOS INPUTS 
const nome = document.getElementById('formProduto').value;
const preco = document.getElementById('listaCalcados').value;

// CRIA O OBJETO CALÇADO 
const novoCalçado = {
    id: id,
    nome: nome,
    preco: preco,
    quantidade: quantidade
};

// ADICIONA O CALÇADO A LISTA
produtos.push(novoCalçado);

localStorage.setItem('produtos', JSON.stringify(produtos));

function exibirProdutos(){
    lista.innerHTML = ''; 
}

const produtosSalvos = localStorage.getItem('produtos');
if (produtosSalvos) {
    produtos = JSON.parse(produtosSalvos);
    exibirProdutos();
}

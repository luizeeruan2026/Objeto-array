const itemRemovidos = [];
const carrinho = ['Notebook','Teclado','Mouse','Monitor','Celular'];
console.log(carrinho);
console.table(carrinho);

// ordenando o array
carrinho.sort

// inserir um novo valor no início do array
carrinho.unshift('Tablet');
console.table(carrinho);

// excluir o primeiro valor array - CUIDADO
itemRemovidos.push(carrinho.shift());
console.table(carrinho);

// inserir no final do array
carrinho.push('Tablet');
console.table(carrinho);

// excluir o ultimo valor do array - CUIDADO
itemRemovidos.push(carrinho.pop());
console.table(carrinho);

// vamos excluir dois produtos partindo do índice 1
carrinho.splice(1,2);
console.table(carrinho);

// inserir dois produtos partindo do índice 1
carrinho.splice(1,0,'Teclado','Mouse','TV','Projetor');
console.table(carrinho);

itemRemovidos.push(carrinho.splice(4,1).join());
console.table(itemRemovidos);
console.table(carrinho);

console.log(itemRemovidos[2]);
itemRemovidos[2] = 'abcdef';
console.table(itemRemovidos);

// ordenando o array
carrinho.sort(); 


// montando a lista com array carrinho

const idCarrinho = document.querySelector('#carrinho');
let totalItens = 0;
carrinho.forEach(item => { 
    idCarrinho.innerHTML += `
    <li>${item}</li>
    `
    totalItens ++;
});

document.querySelector('#totalItens').textContent = `Total de Itens: ${totalItens}`

const idCarrinhoExcluido = document.querySelector('#carrinhoExcluido');

itemRemovidos.forEach(item => { 
    idCarrinhoExcluido.innerHTML += `
    <li>${item}</li>
    `
});


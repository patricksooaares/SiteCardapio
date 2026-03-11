
const nomeClienteEl = document.getElementById("nomeCliente");
const enderecoClienteEl = document.getElementById("enderecoCliente");
const pagamentoClienteEl = document.getElementById("pagamentoCliente");


// Adiciona um ouvinte de evento de clique ao botão e formar o link dinamicamente
const btnPedido = document.querySelector(".btn-whatsapp");

btnPedido.addEventListener("click", (event) => {
    event.preventDefault();

    const mensagem = gerarMensagemWhatsApp();

    if (!mensagem) {
        alert("Selecione pelo menos um item para fazer o pedido.");
        return;
    }

    const telefone = "5535999999999";
    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
});


// Seleciona todos os itens do cardápio em uma variável
const itens = document.querySelectorAll(".item");

let pedido = [];

itens.forEach(item => {
    item.addEventListener("click", () => {

        const nome = item.dataset.nome;
        const preco = Number(item.dataset.preco);

        const index = pedido.findIndex(produto => produto.nome === nome);

        if (index === -1) {
            pedido.push({ nome, preco, quantidade: 1 });
            item.classList.add("selecionado");
        } else {
            pedido[index].quantidade++;
        }

        atualizarTotal();
        atualizarListaPedido();
        atualizarBotaoPedido();
        console.log(pedido);
    });
});


// Calcula o total do pedido
const totalEl = document.getElementById("totalPedido");

function atualizarTotal() {
    let total = 0;

    pedido.forEach(item => {
        total += item.preco * item.quantidade;
    });

    totalEl.textContent = 'R$ ' + total.toFixed(2);
}


// Atualiza a lista de itens do pedido
const listaPedido = document.getElementById("listaPedido");

function atualizarListaPedido() {
    listaPedido.innerHTML = "";

    if (pedido.length === 0) {
        listaPedido.innerHTML = '<p class="vazio">Nenhum item selecionado</p>';
        return;
    }

    pedido.forEach((item, index) => {
        const div = document.createElement("div");
        div.classList.add("item-pedido");

        div.innerHTML = `
            <span>${item.nome}</span>

            <div class="controle-qtd">
                <button class="menos" data-index="${index}">−</button>
                <span>${item.quantidade}</span>
                <button class="mais" data-index="${index}">+</button>
            </div>
        `;

        listaPedido.appendChild(div);
    });
}


// Adiciona funcionalidade de remoção de itens na lista de pedido
listaPedido.addEventListener("click", (event) => {
    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("mais")) {
        pedido[index].quantidade++;
    }

    if (event.target.classList.contains("menos")) {
        pedido[index].quantidade--;

        if (pedido[index].quantidade === 0) {
            const nomeRemovido = pedido[index].nome; // 👈 guarda antes

            pedido.splice(index, 1);

            const cards = document.querySelectorAll(".item");
            cards.forEach(card => {
                if (card.dataset.nome === nomeRemovido) {
                    card.classList.remove("selecionado");
                }
            });
        }
    }

    atualizarListaPedido();
    atualizarTotal();
    atualizarBotaoPedido();
});

// Função que monta mensagem do pedido
function gerarMensagemWhatsApp() {
    if (pedido.length === 0) return null;

    const nome = nomeClienteEl.value.trim();
    const endereco = enderecoClienteEl.value.trim();
    const pagamento = pagamentoClienteEl.value;

    if (!nome || !endereco || !pagamento) {
        alert("Preencha seus dados antes de finalizar o pedido.");
        return null;
    }

    let mensagem = `🧾 *NOVO PEDIDO*\n\n`;
    mensagem += `👤 Cliente: ${nome}\n`;
    mensagem += `📍 Endereço: ${endereco}\n`;
    mensagem += `💳 Pagamento: ${pagamento}\n\n`;
    mensagem += `🛒 Itens:\n`;

    let total = 0;

    pedido.forEach(item => {
        mensagem += `• ${item.quantidade}x ${item.nome} - R$ ${(item.preco * item.quantidade).toFixed(2)}\n`;
        total += item.preco * item.quantidade;
    });

    mensagem += `\n💰 Total: R$ ${total.toFixed(2)}`;

    return mensagem;
}



// Atualizar botao do pedido para ativado ou desativado
function atualizarBotaoPedido() {
    const btnPedido = document.querySelector(".btn-whatsapp");
    if (pedido.length === 0) {
        btnPedido.classList.add("disabled");
    } else {
        btnPedido.classList.remove("disabled");
    }
}

atualizarBotaoPedido();

// Botão para limpar o pedido
const btnLimpar = document.getElementById("btnLimpar");

function limparPedido() {
    pedido = [];

    const cards = document.querySelectorAll(".item");
    cards.forEach(card => card.classList.remove("selecionado"));

    atualizarListaPedido();
    atualizarTotal();
    atualizarBotaoPedido();
}

btnLimpar.addEventListener("click", () => {
    const confirmar = confirm("Tem certeza que deseja limpar o pedido?");
    if (!confirmar) return;

    limparPedido();
});


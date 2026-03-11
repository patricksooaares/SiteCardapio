// Seleciona elementos do DOM
const nomeClienteEl = document.getElementById("nomeCliente");
const enderecoClienteEl = document.getElementById("enderecoCliente");
const pagamentoClienteEl = document.getElementById("formaPagamento"); // corrigido

const btnPedido = document.getElementById("btnPedido"); // usar ID único

const totalEl = document.getElementById("totalPedido");
const listaPedido = document.getElementById("listaPedido");
const btnLimpar = document.getElementById("btnLimpar");

<<<<<<< HEAD
// Seleciona todos os itens do cardápio
=======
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
>>>>>>> 4e8656b72b46ec5c8fcdff84d7ba544343ec9e58
const itens = document.querySelectorAll(".item");

let pedido = [];

// Função para atualizar o botão de pedido
function atualizarBotaoPedido() {
    if (pedido.length === 0) {
        btnPedido.classList.add("disabled");
    } else {
        btnPedido.classList.remove("disabled");
    }
}

// Função para calcular e atualizar o total
function atualizarTotal() {
    let total = 0;
    pedido.forEach(item => total += item.preco * item.quantidade);
    totalEl.textContent = 'R$ ' + total.toFixed(2);
}

// Função para atualizar a lista de itens no resumo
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

// Função que gera a mensagem do WhatsApp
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

// Adiciona funcionalidade ao botão WhatsApp
btnPedido.addEventListener("click", (event) => {
    event.preventDefault();

    const mensagem = gerarMensagemWhatsApp();
    if (!mensagem) return;

    const telefone = "5535996710831"; // seu número do WhatsApp
    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
});

// Adiciona funcionalidade de clique nos itens do cardápio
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
    });
});

// Funcionalidade de mais/menos na lista de pedido
listaPedido.addEventListener("click", (event) => {
    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("mais")) {
        pedido[index].quantidade++;
    }

    if (event.target.classList.contains("menos")) {
        pedido[index].quantidade--;
        if (pedido[index].quantidade === 0) {
            const nomeRemovido = pedido[index].nome;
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

// Limpar pedido
btnLimpar.addEventListener("click", () => {
    const confirmar = confirm("Tem certeza que deseja limpar o pedido?");
    if (!confirmar) return;

    pedido = [];
    const cards = document.querySelectorAll(".item");
    cards.forEach(card => card.classList.remove("selecionado"));

    atualizarListaPedido();
    atualizarTotal();
    atualizarBotaoPedido();
});

// Inicializa botão
atualizarBotaoPedido();
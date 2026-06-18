(function () {

    if (window.assistenteBrisanet) {
        alert("Assistente já está em execução!");
        return;
    }

    window.assistenteBrisanet = true;

    const protocolos = {
        "Suspeita de LOS": `LOS

Realizado contato com o próprio titular. Cliente informa que o equipamento está ligado, porém, apresenta luz vermelha na ONU.

Confirma que não há rompimento de cabos, não houve danos ao equipamento e tampouco queda de energia. Sem sinal e com rota normal, foi aberto O.S para equipe verificar no local.

CTT:`,

        "Instabilidade no WI-FI": `INSTABILIDADE NA CONEXÃO

Realizado contato com o próprio titular. Cliente relata instabilidade na conexão tanto próximo quanto distante do roteador.

Informa que não compartilha a senha, não há local ou horário específico para o problema ocorrer, e poucos aparelhos estão conectados durante o dia.

Diante disso, foram realizadas alterações de canal e modo no roteador, ativado o roteador do cliente e, após testes, o cliente confirma que o acesso foi normalizado.

CTT:`,

        "sem Acesso": `SEM ACESSO COM SINAL

Contato realizado. Cliente relata estar sem acesso, mesmo com sinal normal.

Alterado canal e modo do roteador. Cliente testa e confirma acesso normalizado.`,

        "Configuração Estruturada de Rede Interna": `CONFIGURAÇÃO ESTRUTURADA

Cliente deseja configuração de rede interna particular.

Ciente do valor de R$ 90,00 na fatura mensal, com 20 metros de cabo incluso (valor adicional de R$ 1,60 por metro extra).

Aberto O.S para verificação.`,

        "Cabo da Fibra Rompido": `CABO DE FIBRA ROMPIDO

Contato realizado com o titular. Cliente informa que está sem acesso devido ao rompimento do cabo de fibra causado por um caminhão na rua.

Sem sinal e com rota normal, aberto O.S para verificação.`,

        "Alteração de cômodo": `ALTERAÇÃO DE CÔMODO

Contato realizado com a titular.

Cliente deseja mudar o equipamento de cômodo, ciente da taxa de R$ 30,00 para alteração e R$ 0,60 por metro de cabo de fibra, se necessário.

Aberto O.S para atendimento.`,

        "Informações do Serviço": `INFORMAÇÕES DO SERVIÇO`
    };

    const painel = document.createElement("div");

    painel.style.cssText = `
        position:fixed;
        top:20px;
        right:20px;
        width:320px;
        background:#1f2937;
        color:white;
        z-index:999999;
        border-radius:10px;
        padding:12px;
        font-family:Arial;
        box-shadow:0 0 10px rgba(0,0,0,.3);
    `;

    painel.innerHTML = `
        <div style="font-weight:bold;margin-bottom:10px;">
            Assistente Brisanet
        </div>

        <div id="ab-status">
            Procurando etiquetas...
        </div>

        <button id="ab-btn"
            style="
                margin-top:10px;
                width:100%;
                padding:8px;
                cursor:pointer;
                display:none;
            ">
            Inserir Protocolo
        </button>
    `;

    document.body.appendChild(painel);

    let protocoloAtual = null;
    let chamadoAtual = null;

    function detectarEtiqueta() {

        const urlAtual = location.href;

        if (urlAtual !== chamadoAtual) {
            chamadoAtual = urlAtual;
            protocoloAtual = null;
        }

        const spans = [...document.querySelectorAll("nz-tag span, span")];

        for (const span of spans) {

            const texto = span.textContent.trim();

            if (protocolos[texto]) {

                protocoloAtual = protocolos[texto];

                document.getElementById("ab-status").innerHTML =
                    `<b>Etiqueta:</b> ${texto}`;

                document.getElementById("ab-btn").style.display = "block";

                return;
            }
        }

        document.getElementById("ab-status").innerHTML =
            "Nenhuma etiqueta reconhecida";

        document.getElementById("ab-btn").style.display = "none";
    }

    document.getElementById("ab-btn").onclick = () => {

        const textarea = document.querySelector(
            'textarea[placeholder="Escreva uma nova mensagem..."]'
        );

        if (!textarea || !protocoloAtual) return;

        textarea.value = protocoloAtual;

        textarea.dispatchEvent(
            new Event("input", { bubbles: true })
        );

        textarea.dispatchEvent(
            new Event("change", { bubbles: true })
        );
    };

    setInterval(detectarEtiqueta, 1500);

})();

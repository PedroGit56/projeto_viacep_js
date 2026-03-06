
function limparCampos() {
    document.getElementById('cep').value = '';
    document.getElementById('localidade').value = '';
    document.getElementById('rua').value = '';
    document.getElementById('bairro').value = '';
    document.getElementById('estado').value = '';

    const sucessoDiv = document.getElementById("sucessoCep");
    if (sucessoDiv) {
        sucessoDiv.remove();
    }

    const erroDiv = document.getElementById("erroCep");
    if (erroDiv) {
        erroDiv.remove();
    }

    const dadosDiv = document.getElementById("sucessoDados");
    if (dadosDiv) {
        dadosDiv.remove();
    }
}

async function pegarDadosCep() {

    try {

        const cep = document.getElementById('cep').value;
        const url = `https://viacep.com.br/ws/${cep}/json/`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erro na requisição");
        }

        const data = await response.json();

        if (data.erro) {
            throw new Error("CEP não encontrado");
        }

        const erroDiv = document.getElementById("erroCep");
        if (erroDiv) {
            erroDiv.remove();
        }

        let sucessoDiv = document.getElementById("sucessoCep");

        if (!sucessoDiv) {
            sucessoDiv = document.createElement("div");
            sucessoDiv.id = "sucessoCep";

            sucessoDiv.style.backgroundColor = "#1aa51c";
            sucessoDiv.style.color = "#ffffff";
            sucessoDiv.style.padding = "10px";
            sucessoDiv.style.border = "1px solid #1e9f29";
            sucessoDiv.style.marginTop = "10px";
            sucessoDiv.style.borderRadius = "16px";
            sucessoDiv.style.fontWeight = "bold";

            document.body.appendChild(sucessoDiv);
        }

        sucessoDiv.textContent = `CEP encontrado com sucesso`;

        let dadosDiv = document.getElementById("sucessoDados");
         if (!dadosDiv) {
            dadosDiv = document.createElement("div");
            dadosDiv.id = "sucessoDados";

            dadosDiv.style.backgroundColor = "#1aa51c";
           dadosDiv.style.color = "#ffffff";
            dadosDiv.style.padding = "10px";
            dadosDiv.style.border = "1px solid #1e9f29";
            dadosDiv.style.marginTop = "10px";
            dadosDiv.style.borderRadius = "16px";
           dadosDiv.style.fontWeight = "bold";

            document.body.appendChild(dadosDiv);
        }

        dadosDiv.innerHTML = ` 
            CEP: ${data.cep} <br>
            Logradouro: ${data.logradouro} <br> 
            Bairro: ${data.bairro} <br>
            Cidade: ${data.localidade} - ${data.uf}
            `;
            
        

        document.getElementById('localidade').value = data.localidade;
        document.getElementById('rua').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('estado').value = data.uf;

    } catch (err) {

        const sucessoDiv = document.getElementById("sucessoCep");
        if (sucessoDiv) {
            sucessoDiv.remove();
        }

         const dadosDiv = document.getElementById("sucessoDados");
        if (dadosDiv) {
            dadosDiv.remove();
        }

        if (!document.getElementById("erroCep")) {

            let divErro = document.createElement("div");
            divErro.id = "erroCep";

            divErro.style.backgroundColor = "#cc0000";
            divErro.style.color = "#ffffff";
            divErro.style.padding = "10px";
            divErro.style.border = "1px solid #cc0000";
            divErro.style.marginTop = "10px";
            divErro.style.borderRadius = "16px";
            divErro.style.fontWeight = "bold";

            divErro.textContent = "Ops, ocorreu um erro: " + err.message;

            document.body.appendChild(divErro);
        }
    }

    CepLimpo();
}


document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("buscar");

    if (botao) {
        botao.addEventListener("click", pegarDadosCep);
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const botao_limpar = document.getElementById("limpar");

    if (botao_limpar) {
        botao_limpar.addEventListener("click", limparCampos);
    }
});
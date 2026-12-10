var tarefas = JSON.parse(
    localStorage.getItem("minhasTarefas")
) || [];

var campo = document.getElementById("novaTarefa");
var botao = document.getElementById("btnAdicionar");
var lista = document.getElementById("listaTarefas");
var contador = document.getElementById("contador");
var btnLimparTudo = document.getElementById("btnLimparTudo");


botao.addEventListener("click", adicionarTarefa);

btnLimparTudo.addEventListener("click", limparTudo);

campo.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});

function adicionarTarefa() {

    var texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    var tarefa = {
        nome: texto,
        concluida: false
    };

    tarefas.push(tarefa);

    campo.value = "";

    salvarTarefas();
    mostrarTarefas();
}

function salvarTarefas() {

    localStorage.setItem(
        "minhasTarefas",
        JSON.stringify(tarefas)
    );

}

function mostrarTarefas() {

    lista.innerHTML = "";

    var concluidas = 0;

    tarefas.forEach(function(tarefa, index) {

        var item = document.createElement("li");

        item.className = "item-tarefa";

        var texto = document.createElement("span");

        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.className = "concluida";
            concluidas++;
        }

        texto.addEventListener("click", function() {

            tarefa.concluida = !tarefa.concluida;

            salvarTarefas();
            mostrarTarefas();

        });

        var excluir = document.createElement("button");

        excluir.textContent = "Excluir";
        excluir.className = "btnExcluir";

        excluir.addEventListener("click", function() {

            tarefas.splice(index, 1);

            salvarTarefas();
            mostrarTarefas();

        });

        item.appendChild(texto);
        item.appendChild(excluir);

        lista.appendChild(item);

    });

    if (tarefas.length === 0) {

        contador.textContent =
            "Você não tem tarefas. Que tal adicionar uma?";

    } else {

        contador.textContent =
            concluidas + " de " + tarefas.length +
            " tarefa(s) concluída(s).";

    }

    salvarTarefas();

}

function limparTudo() {

    if (tarefas.length === 0) {
        alert("Não existem tarefas para apagar!");
        return;
    }

    var confirmar = confirm(
        "Deseja apagar todas as tarefas?"
    );

    if (confirmar) {

        tarefas = [];

        salvarTarefas();
        mostrarTarefas();

        alert("Todas as tarefas foram apagadas!");

    }

}

mostrarTarefas();

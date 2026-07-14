const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nome = document.getElementById("nome").value;

        if (nome === "") {

            alert("Digite seu nome!");

        } else {

            alert("Obrigado pelo contato, " + nome + "!");

        }

    });

}
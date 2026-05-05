function exibir_dados() {
    let nome = document.getElementById("nome").value;
    let sobrenome = document.getElementById("sobrenome").value;
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let idade = document.getElementById("idade").value;
    let telefone = document.getElementById("telefone").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;
    let curso = document.getElementById("curso").value;
    let sexo = document.getElementById("sexo").value;

    document.getElementById("dado").innerHTML = `
        Nome: ${nome} ${sobrenome} <br>
        Email: ${email} <br>
        Idade: ${idade} <br>
        Telefone: ${telefone} <br>
        Cidade: ${cidade} - ${estado} <br>
        Curso: ${curso} <br>
        Sexo: ${sexo}
    `;
}


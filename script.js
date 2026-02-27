const api_url = "http://localhost:8080/usuarios";

function listarUsuarios() {
  fetch(api_url)
    .then(res => res.json())
    .then(dados => {
      const tabela = document.getElementById("tabelaUsuarios");
      tabela.innerHTML = "";
      dados.forEach(usuario => {
        tabela.innerHTML += `
          <tr>
            <td>${usuario.id}</td>
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td class="actions">
              <button onclick="editarUsuario(${usuario.id}, '${usuario.nome}', '${usuario.email}')">Editar</button>
              <button onclick="excluirUsuario(${usuario.id})">Excluir</button>
            </td>
          </tr>
        `
      })
    })
    .catch(err => alert("Erro ao listar usuários: " + err.message))
}

function salvarUsuarios() {
  const id = document.getElementById("id").value;
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  if (!nome || !email) {
    alert("Preencha todos os campos");
    return;
  }

  const usuario = { nome, email };

  if (id) {
    fetch(`${api_url}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario)
    }).then(() => {
      limparFormulario();
      listarUsuarios(); 
    })
  } else {

    fetch(api_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario)
    }).then(() => {
      limparFormulario();
      listarUsuarios();
    })
  }
}

function editarUsuario(id, nome, email) {
  document.getElementById("id").value = id;
  document.getElementById("nome").value = nome;
  document.getElementById("email").value = email;
}

function excluirUsuario(id) {
  if (!confirm("Deseja realmente excluir?")) return;
  fetch(`${api_url}/${id}`, { method: "DELETE" })
    .then(() => listarUsuarios());
}

function limparFormulario() {
  document.getElementById("id").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
}

listarUsuarios();
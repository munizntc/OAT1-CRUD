
let usuarios = [];


function criarUsuario(id, nome, email) {
    const usuario = { id, nome, email };
    usuarios.push(usuario);
    return usuario;
}


function listarUsuarios() {
    return usuarios;
}

function buscarUsuarioPorId(id) {
    return usuarios.find(u => u.id === id);
}


function atualizarUsuario(id, novoNome, novoEmail) {
    const usuario = usuarios.find(u => u.id === id);
    if (usuario) {
        usuario.nome = novoNome;
        usuario.email = novoEmail;
        return usuario;
    } else {
        return null;
    }
}


function deletarUsuario(id) {
    const index = usuarios.findIndex(u => u.id === id);
    if (index !== -1) {
        return usuarios.splice(index, 1)[0];
    } else {
        return null;
    }
}


criarUsuario(1, "Alexandre", "alex@mail.com");
criarUsuario(2, "Maria", "maria@mail.com");

console.log("Todos os usuários:", listarUsuarios());
console.log("Buscar id 2:", buscarUsuarioPorId(2));

atualizarUsuario(2, "Maria Silva", "maria.silva@mail.com");
console.log("Depois da atualização:", listarUsuarios());

deletarUsuario(1);
console.log("Depois da deleção:", listarUsuarios());

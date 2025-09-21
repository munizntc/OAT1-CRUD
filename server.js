const express = require('express');
const app = express();
app.use(express.json());

let usuarios = [];

// Create
app.post('/usuarios', (req, res) => {
    const { id, nome, email } = req.body;
    const usuario = { id, nome, email };
    usuarios.push(usuario);
    res.json(usuario);
});

// Read all
app.get('/usuarios', (req, res) => {
    res.json(usuarios);
});

// Read by ID
app.get('/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id == req.params.id);
    if (usuario) res.json(usuario);
    else res.status(404).send('Usuário não encontrado');
});

// Update
app.put('/usuarios/:id', (req, res) => {
    const usuario = usuarios.find(u => u.id == req.params.id);
    if (usuario) {
        usuario.nome = req.body.nome;
        usuario.email = req.body.email;
        res.json(usuario);
    } else res.status(404).send('Usuário não encontrado');
});

// Delete
app.delete('/usuarios/:id', (req, res) => {
    const index = usuarios.findIndex(u => u.id == req.params.id);
    if (index !== -1) {
        const removido = usuarios.splice(index, 1);
        res.json(removido);
    } else res.status(404).send('Usuário não encontrado');
});

usuarios.push(
  { id: 1, nome: "Alexandre", email: "alex@mail.com" },
  { id: 2, nome: "Maria", email: "maria@mail.com" }
);

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
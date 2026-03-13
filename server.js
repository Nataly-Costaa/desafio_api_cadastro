require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let cadastros = [];
let proximoId = 1;

function emailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function telefoneValido(telefone) {
    const regex = /^[0-9]{10,11}$/; 
    return regex.test(telefone);
}

function validarCadastro(req, res, next) {
    const { nome, email, telefone, mensagem } = req.body;

    if (!nome || nome.length < 3) {
        return res.status(400).json({
            erro: "Nome é obrigatório e deve ter no mínimo 3 caracteres"
        });
    }

    if (!email || !emailValido(email)) {
        return res.status(400).json({
            erro: "E-mail inválido"
        });
    }

    if (!telefone || !telefoneValido(telefone)) {
        return res.status(400).json({
            erro: "Telefone inválido. Use apenas números (10 ou 11 dígitos)"
        });
    }

    if (mensagem && mensagem.length > 500) {
        return res.status(400).json({
            erro: "Mensagem muito longa (máximo 500 caracteres)"
        });
    }

    next();
}

app.get("/", (req, res) => {
    res.send("API rodando!");
});

app.get("/cadastros", (req, res) => {
    res.json(cadastros);
});

app.post("/cadastros", validarCadastro, (req, res) => {

    const { nome, email, telefone, mensagem } = req.body;

    const novoCadastro = {
        id: proximoId++,
        nome,
        email,
        telefone,
        mensagem: mensagem || null,
    };

    cadastros.push(novoCadastro);

    res.status(201).json({
        mensagem: "Cadastro enviado com sucesso",
        cadastro: novoCadastro
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        erro: "Erro interno do servidor"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
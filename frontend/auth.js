// 📡 API CORRETA
const API_AUTH = "../backend/api/auth.php";

// 🔐 Verifica se está logado
function estaLogado() {
    return localStorage.getItem('usuarioLogado') !== null;
}

// 🔄 Atualiza menu do usuário
function atualizarInterfaceUsuario() {
    const areaUsuario = document.getElementById('areaUsuario');
    const btnAdicionar = document.getElementById('btnAdicionar');
    const usuario = estaLogado() ? JSON.parse(localStorage.getItem('usuarioLogado')) : null;

    if (usuario) {
        areaUsuario.innerHTML = `
            <span class="mr-2 text-sm">Bem-vindo, ${usuario.nome}</span>
            <button onclick="sair()" class="text-red-500 text-sm">Sair</button>
        `;
        btnAdicionar.classList.remove('hidden');
    } else {
        areaUsuario.innerHTML = `
            <button onclick="abrirModal('login')" class="px-3 py-1 bg-green-600 text-white rounded text-sm mr-2">Entrar</button>
            <button onclick="abrirModal('cadastro')" class="px-3 py-1 border border-green-600 text-green-600 rounded text-sm">Criar Conta</button>
        `;
        btnAdicionar.classList.add('hidden');
    }
}

// 📥 Login
async function logar(dados) {
    try {
        const res = await fetch(API_AUTH, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ acao: "logar", email: dados.email, senha: dados.senha })
        });
        const r = await res.json();
        if (r.erro) return alert("❌ " + r.erro);

        localStorage.setItem("usuarioLogado", JSON.stringify(r.usuario));
        alert("✅ Login feito!");
        fecharModal();
        atualizarInterfaceUsuario();
        carregarFilmes();
    } catch (e) { alert("❌ Erro: " + e) }
}

// 📝 Cadastro
async function cadastrar(dados) {
    if (dados.senha !== dados.confirmarSenha) return alert("❌ Senhas diferentes!");
    try {
        const res = await fetch(API_AUTH, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ acao: "cadastrar", nome: dados.nome, email: dados.email, senha: dados.senha })
        });
        const r = await res.json();
        if (r.erro) return alert("❌ " + r.erro);

        alert("✅ Conta criada! Faça login.");
        abrirModal('login');
    } catch (e) { alert("❌ Erro: " + e) }
}

// 🚪 Sair
function sair() {
    localStorage.removeItem('usuarioLogado');
    atualizarInterfaceUsuario();
    carregarFilmes();
    fecharModal();
}

// 🌐 Idiomas
const textos = {
    pt: { tituloPagina: "Encontre os melhores filmes", lblBuscar: "Buscar filme", lblGenero: "Gênero", btnBuscar: "Pesquisar", txtAdicionar: "Adicionar Filme", txtVerDetalhes: "Ver Detalhes", txtRecomendados: "🎯 Recomendados" },
    en: { tituloPagina: "Find best movies", lblBuscar: "Search movie", lblGenero: "Genre", btnBuscar: "Search", txtAdicionar: "Add Movie", txtVerDetalhes: "View Details", txtRecomendados: "🎯 Recommended" }
};

function mudarIdioma(lingua) {
    Object.keys(textos[lingua]).forEach(chave => {
        const el = document.getElementById(chave);
        if (el) el.textContent = textos[lingua][chave];
    });
}

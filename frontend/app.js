// 🎨 Tema
function alternarTema() {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('tema', document.documentElement.classList.contains('dark') ? 'escuro' : 'claro');
}

// 🪟 MODAIS — AGORA 100% FUNCIONA
function abrirModal(tipo) {
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('tituloModal');
    const conteudo = document.getElementById('conteudoModal');

    if (tipo === 'login') {
        titulo.textContent = "Entrar";
        conteudo.innerHTML = `
        <form onsubmit="event.preventDefault(); logar({email:this.email.value, senha:this.senha.value})" class="space-y-3">
            <input name="email" type="email" placeholder="Seu e-mail" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="senha" type="password" placeholder="Sua senha" required class="w-full p-2 border rounded dark:bg-gray-700">
            <button type="submit" class="w-full bg-green-600 text-white p-2 rounded">Entrar</button>
            <p onclick="abrirModal('cadastro')" class="text-center text-blue-500 text-sm mt-2 cursor-pointer">Não tem conta? Cadastre-se</p>
        </form>`;
        modal.classList.remove('hidden');
    }

    if (tipo === 'cadastro') {
        titulo.textContent = "Criar Conta";
        conteudo.innerHTML = `
        <form onsubmit="event.preventDefault(); cadastrar({nome:this.nome.value, email:this.email.value, senha:this.senha.value, confirmarSenha:this.confirmar.value})" class="space-y-3">
            <input name="nome" placeholder="Nome completo" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="email" type="email" placeholder="E-mail" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="senha" type="password" placeholder="Senha" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="confirmar" type="password" placeholder="Confirmar senha" required class="w-full p-2 border rounded dark:bg-gray-700">
            <button type="submit" class="w-full bg-green-600 text-white p-2 rounded">Cadastrar</button>
            <p onclick="abrirModal('login')" class="text-center text-blue-500 text-sm mt-2 cursor-pointer">Já tem conta? Entre aqui</p>
        </form>`;
        modal.classList.remove('hidden');
    }

    if (tipo === 'adicionar') {
        if (!estaLogado()) { abrirModal('login'); return; }
        titulo.textContent = "Adicionar Filme";
        conteudo.innerHTML = `
        <form onsubmit="event.preventDefault(); adicionarFilme({titulo:this.titulo.value, ano:this.ano.value, genero:this.genero.value, sinopse:this.sinopse.value})" class="space-y-3">
            <input name="titulo" placeholder="Título" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="ano" type="number" placeholder="Ano" required class="w-full p-2 border rounded dark:bg-gray-700">
            <input name="genero" placeholder="Gênero (ex: Ação)" required class="w-full p-2 border rounded dark:bg-gray-700">
            <textarea name="sinopse" placeholder="Sinopse" rows="3" required class="w-full p-2 border rounded dark:bg-gray-700"></textarea>
            <button type="submit" class="w-full bg-blue-600 text-white p-2 rounded">Salvar Filme</button>
        </form>`;
        modal.classList.remove('hidden');
    }

    if (tipo === 'modalInterno') modal.classList.remove('hidden');
}

function fecharModal() {
    document.getElementById("modal").classList.add('hidden');
}

// 🚀 Iniciar tudo
document.addEventListener("DOMContentLoaded", () => {
    atualizarInterfaceUsuario();
    carregarFilmes();
    mudarIdioma('pt');

    const btnPesquisar = document.querySelector('button.bg-primary');
    if (btnPesquisar) btnPesquisar.addEventListener('click', pesquisarFilmes);

    const inputBuscar = document.getElementById('buscarInput');
    if (inputBuscar) inputBuscar.addEventListener('keypress', e => e.key === 'Enter' && pesquisarFilmes());
});

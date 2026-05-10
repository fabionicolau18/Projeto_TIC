// 📡 API CORRETA
const API_FILMES = "../backend/api/filmes.php";

// 🎬 Carregar filmes
async function carregarFilmes() {
    try {
        const res = await fetch(API_FILMES);
        if (!res.ok) throw new Error("Servidor não respondeu");
        const filmes = await res.json();
        const lista = document.getElementById("listaFilmes");
        lista.innerHTML = "";

        if (filmes.length === 0) {
            lista.innerHTML = `
            <div class="col-span-full text-center py-16 text-gray-500 dark:text-gray-400">
                <i class="fa fa-film text-6xl mb-4"></i>
                <p>Nenhum filme cadastrado.<br>Clique no <strong class="text-primary">+</strong> para adicionar!</p>
            </div>`;
            return;
        }

        filmes.forEach(f => {
            const div = document.createElement("div");
            div.className = "bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition overflow-hidden";
            div.innerHTML = `
                <div class="h-44 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                    <i class="fa fa-film text-gray-400 text-5xl"></i>
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-lg mb-1">${f.titulo}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">${f.ano} • ${f.genero}</p>
                    <p class="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mb-3">${f.sinopse}</p>
                    <button onclick="verDetalhe(${f.id}, '${f.genero.replace(/'/g, "\\'")}')" 
                            class="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-lg text-sm">
                        Ver Detalhes
                    </button>
                </div>
            `;
            lista.appendChild(div);
        });

    } catch (erro) {
        console.error(erro);
        document.getElementById("listaFilmes").innerHTML = `<p class="text-red-500 text-center col-span-full">Erro: ${erro.message}</p>`;
    }
}

// ➕ Adicionar Filme
async function adicionarFilme(dados) {
    if (!estaLogado()) return alert("❌ Precisa logar primeiro!");
    try {
        await fetch(API_FILMES, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(dados)
        });
        alert("✅ Filme adicionado!");
        fecharModal();
        carregarFilmes();
    } catch (e) { alert("❌ Erro: " + e) }
}

// 🔍 Ver Detalhes + Recomendações
async function verDetalhe(id, genero) {
    try {
        const res = await fetch(`${API_FILMES}?id=${id}`);
        const data = await res.json();
        const filme = data.filme;
        const resAll = await fetch(API_FILMES);
        const todos = await resAll.json();

        const recomendados = todos.filter(f => f.id != id && f.genero === genero).slice(0,3);

        document.getElementById("tituloModal").textContent = filme.titulo;
        document.getElementById("conteudoModal").innerHTML = `
            <div class="space-y-3">
                <p><strong>Ano:</strong> ${filme.ano}</p>
                <p><strong>Gênero:</strong> ${filme.genero}</p>
                <p><strong>Sinopse:</strong><br>${filme.sinopse}</p>

                <div class="mt-4 pt-3 border-t dark:border-gray-700">
                    <h4 class="font-bold text-green-500 mb-2">🎯 Recomendados para ti:</h4>
                    ${recomendados.length ? recomendados.map(r => `<p class="text-sm">• ${r.titulo} (${r.ano})</p>`).join('') : "<p class='text-sm text-gray-500'>Sem recomendações</p>"}
                </div>
            </div>
        `;
        abrirModal("modalInterno");
    } catch (e) { alert("❌ Erro ao carregar detalhes") }
}

// 🔎 Pesquisar
async function pesquisarFilmes() {
    const termo = document.getElementById("buscarInput").value.trim().toLowerCase();
    const genero = document.getElementById("generoSelect").value;
    try {
        const res = await fetch(API_FILMES);
        const todos = await res.json();
        const filtrados = todos.filter(f => 
            f.titulo.toLowerCase().includes(termo) && (!genero || f.genero === genero)
        );

        const lista = document.getElementById("listaFilmes");
        lista.innerHTML = "";

        if (filtrados.length === 0) {
            lista.innerHTML = `<div class="col-span-full text-center py-10">Nenhum resultado encontrado</div>`;
            return;
        }

        filtrados.forEach(f => {
            const div = document.createElement("div");
            div.className = "bg-white dark:bg-gray-800 rounded-xl shadow p-4";
            div.innerHTML = `
                <h3 class="font-bold">${f.titulo}</h3>
                <p class="text-sm">${f.ano} • ${f.genero}</p>
                <button onclick="verDetalhe(${f.id}, '${f.genero}')" class="text-primary text-sm mt-2">Ver Detalhes</button>
            `;
            lista.appendChild(div);
        });

    } catch (e) { alert("Erro na pesquisa") }
}

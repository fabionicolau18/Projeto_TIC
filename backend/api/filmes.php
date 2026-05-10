<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// 📁 Arquivo onde vamos salvar os dados (simples e funcional)
$arquivo_dados = __DIR__ . "/filmes_dados.json";

// 📄 Se não existir o arquivo, cria um vazio
if (!file_exists($arquivo_dados)) {
    file_put_contents($arquivo_dados, json_encode([]));
}

// 📖 LER TODOS OS FILMES
if ($_SERVER['REQUEST_METHOD'] === 'GET' && !isset($_GET['id'])) {
    $dados = file_get_contents($arquivo_dados);
    echo $dados;
    exit;
}

// 🔍 LER UM FILME POR ID
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $todos = json_decode(file_get_contents($arquivo_dados), true);
    $id = (int)$_GET['id'];
    $encontrado = null;
    foreach ($todos as $f) {
        if ($f['id'] === $id) { $encontrado = $f; break; }
    }
    echo json_encode(["filme" => $encontrado]);
    exit;
}

// ➕ ADICIONAR NOVO FILME
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $conteudo = file_get_contents("php://input");
    $novo = json_decode($conteudo, true);

    if (!$novo || !isset($novo['titulo'], $novo['ano'], $novo['genero'], $novo['sinopse'])) {
        echo json_encode(["erro" => "Dados incompletos"]);
        exit;
    }

    $todos = json_decode(file_get_contents($arquivo_dados), true);
    $novo['id'] = time() + rand(100,999); // ID único
    $todos[] = $novo;

    file_put_contents($arquivo_dados, json_encode($todos, JSON_PRETTY_PRINT));
    echo json_encode(["sucesso" => true, "id" => $novo['id']]);
    exit;
}

// ❌ CASO NÃO SEJA NENHUMA AÇÃO
echo json_encode(["erro" => "Ação inválida"]);
?>

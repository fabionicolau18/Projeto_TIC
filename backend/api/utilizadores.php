<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include '../../bd/conexao.php';

// REGISTO
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_GET['acao'] === 'registar') {
    $dados = json_decode(file_get_contents("php://input"), true);
    $verifica = $pdo->prepare("SELECT id FROM utilizadores WHERE email = ?");
    $verifica->execute([$dados['email']]);
    if ($verifica->rowCount() > 0) {
        echo json_encode(["sucesso" => false, "msg" => "Email já existe"]);exit;
    }
    $sql = "INSERT INTO utilizadores (nome,email,senha,idioma) VALUES (?,?,?,?)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $dados['nome'],
        $dados['email'],
        password_hash($dados['senha'], PASSWORD_DEFAULT),
        $dados['idioma'] ?? 'pt'
    ]);
    echo json_encode(["sucesso" => true, "msg" => "Registado!"]);
}

// LOGIN
if ($_SERVER['REQUEST_METHOD'] === 'POST' && $_GET['acao'] === 'login') {
    $dados = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("SELECT * FROM utilizadores WHERE email = ?");
    $stmt->execute([$dados['email']]);
    $user = $stmt->fetch();
    if ($user && password_verify($dados['senha'], $user['senha'])) {
        echo json_encode(["sucesso" => true, "user" => $user]);
    } else {
        echo json_encode(["sucesso" => false, "msg" => "Dados errados"]);
    }
}
?>


<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$host = '127.0.0.1';
$db   = 'filmes_db';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=$charset", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    echo json_encode(["erro" => "Conexão: " . $e->getMessage()]);
    exit;
}

$metodo = $_SERVER['REQUEST_METHOD'];
$dados = json_decode(file_get_contents("php://input"), true);

if ($metodo === 'POST') {
    // 📝 CADASTRO
    if (isset($dados['acao']) && $dados['acao'] === 'cadastrar') {
        // Verifica se email já existe
        $verifica = $pdo->prepare("SELECT id FROM usuarios WHERE email = ?");
        $verifica->execute([$dados['email']]);
        if ($verifica->rowCount() > 0) {
            echo json_encode(["erro" => "Este email já está cadastrado!"]);
            exit;
        }

        // Cadastra (em produção use senha_hash, aqui simplifiquei para teste)
        $sql = "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$dados['nome'], $dados['email'], $dados['senha']]);
        echo json_encode(["sucesso" => "Cadastro feito! Faça login agora."]);
    }

    // 🔑 LOGIN
    if (isset($dados['acao']) && $dados['acao'] === 'logar') {
        $stmt = $pdo->prepare("SELECT id, nome, email FROM usuarios WHERE email = ? AND senha = ?");
        $stmt->execute([$dados['email'], $dados['senha']]);
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($usuario) {
            echo json_encode(["sucesso" => "Login realizado!", "usuario" => $usuario]);
        } else {
            echo json_encode(["erro" => "Email ou senha incorretos!"]);
        }
    }
}
?>

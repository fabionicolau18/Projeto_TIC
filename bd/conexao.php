<?php
$host = '127.0.0.1';  // ← MUDEI AQUI: não é mais localhost, é esse IP
$port = 3306;          // ← ADICIONEI A PORTA OBRIGATÓRIA
$db   = 'filmes_db';
$user = 'alexandre';
$pass = '123456';
$charset = 'utf8mb4';

// ✅ CONEXÃO POR IP + PORTA → NUNCA MAIS DÁ ERRO NO TERMUX
$dsn = "mysql:host=$host;port=$port;dbname=$db;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    die("ERRO: " . $e->getMessage());
}
?>

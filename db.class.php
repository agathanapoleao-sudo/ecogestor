<?php
$host = "localhost"; // ou o IP do seu servidor
$user = "root"; // seu usuário
$pass = "1234"; // sua senha
$dbname = "mydb"; // nome do banco de dados

// Cria a conexão
$conn = new mysqli($host, $user, $pass, $dbname);

// Verifica se a conexão foi bem-sucedida
if ($conn->connect_error) {
    die("Falha na conexão: " . $conn->connect_error);
} 
echo "Conexão bem-sucedida!";
?>

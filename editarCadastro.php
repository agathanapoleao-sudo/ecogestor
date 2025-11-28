<?php
require "db.class.php";

if (!isset($_GET["id"])) {
    header("Location: listar.php");
    exit;
}

$id = $_GET["id"];

// Buscar dados atuais
$stmt = $conn->prepare("SELECT * FROM usuarios WHERE idusuarios=?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$usuario = $result->fetch_assoc();
$stmt->close();

if (!$usuario) {
    echo "Usuário não encontrado!";
    exit;
}

// Atualizar se enviado
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nome = $_POST["nome"];
    $apelido = $_POST["apelido"];

    $stmt = $conn->prepare("UPDATE usuarios SET nomeCompleto=?, apelido=? WHERE idusuarios=?");
    $stmt->bind_param("ssi", $nome, $apelido, $id);

    if ($stmt->execute()) {
        header("Location: listar.php?msg=atualizado");
        exit;
    } else {
        echo "Erro: " . $stmt->error;
    }
    $stmt->close();
}
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Editar Usuário</title>
</head>
<body>
    <h2>Editar Usuário</h2>
    <form method="POST" action="">
        <label>Nome:</label><br>
        <input type="text" name="nome" value="<?= $usuario['nomeCompleto'] ?>"><br><br>

        <label>Apelido:</label><br>
        <input type="text" name="apelido" value="<?= $usuario['apelido'] ?>"><br><br>

        <button type="submit">Salvar Alterações</button>
    </form>
    <br>
    <a href="listar.php">Voltar</a>
</body>
</html>

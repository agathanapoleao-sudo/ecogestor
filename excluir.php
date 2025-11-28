<?php
require "db.class.php";

if (!isset($_GET["idCadastro"])) {
    //header("Location: listar.php");
    print "não achei o id";
    exit;   
}

$id = $_GET["idCadastro"];

$stmt = $conn->prepare("DELETE FROM cadastro WHERE idCadastro=?");
var_dump($stmt);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    header("Location: listar.php?msg=excluido");
    exit;
} else {
    echo "Erro: " . $stmt->error;
}
$stmt->close();
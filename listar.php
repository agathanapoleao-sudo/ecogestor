<?php
require "db.class.php";
$result = $conn->query("SELECT * FROM cadastro ORDER BY idCadastro");
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Lista de Cadastros</title>
</head>
<body>
    <h2>Lista de Cadastros</h2>

    <?php if (isset($_GET["msg"])): ?>
        <p style="color:green;">
            <?php 
                if ($_GET["msg"] == "cadastrado") echo "Usuário cadastrado com sucesso!";
                if ($_GET["msg"] == "atualizado") echo "Usuário atualizado!";
                if ($_GET["msg"] == "excluido") echo "Usuário excluído!";
            ?>
        </p>
    <?php endif; ?>

    <a href="cadastro.php">+ Novo Cadastro</a>
    <br><br>
    <a href="./index.php" class="nav-item">Home</a>
    <br><br>

    <table border="1" cellpadding="5">
        <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Endereço</th>
            <th>Contato</th>
            <th>Categoria</th>
            <th>Ação</th>
        </tr>
        <?php while ($row = $result->fetch_assoc()) { ?>
            <tr>
                <td><?= $row["idCadastro"] ?></td>
                <td><?= $row["nome"] ?></td>
                <td><?= $row["endereco"] ?></td>
                <td><?= $row["contato"] ?></td>
                <td><?= $row["categoria_idcategoria"] ?></td>
                <td>
                    <a href="excluir.php?idCadastro=<?= $row['idCadastro'] ?>" onclick="return confirm('Tem certeza que deseja excluir?')">Excluir</a>
                </td>
            </tr>
        <?php } ?>
    </table>
</body>
</html>

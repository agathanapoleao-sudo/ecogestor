<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro - EcoGestor</title>
    <link rel="stylesheet" href="./cadastro.css">
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">

<?php
// Incluindo o arquivo de conexão
include 'db.class.php';  // Supondo que o arquivo de conexão se chame 'conexao.php'

// Consulta SQL para usar no login
$sql = "SELECT * FROM cadastro";

// Executando a consulta
$result = $conn->query($sql);

// Verificando se há resultados
if ($result->num_rows > 0) {
    // Exibindo os resultados
    while($row = $result->fetch_assoc()) {
        
        $nome = $row["nome"];
        $endereco = $row["contato"];
        $contato = $row["contato"];
        $categoria = $row["categoria_idcategoria"];
        $senha = $row["senha"];
    }
} else {
    echo "Nenhum resultado encontrado.";
}

// Se o formulário for enviado
// passa as informações do formulário para as variáveis do PHP
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nome = $_POST["nome"];
    $endereco = $_POST["endereco"];
    $contato = $_POST["contato"];
    $categoria = 1;
    $senha = $_POST["senha"];


    // Previne SQL Injection
    // passa os valores das variáveis para o comando INSERT do MySQL
    $stmt = $conn->prepare("INSERT INTO cadastro (nome, endereco, contato, Categoria_idCategoria, senha)  VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param( 'sssis', $nome, $endereco, $contato, $categoria, $senha);
    
    if ($stmt->execute()) {
        echo "<p style='color:green;'>Registro salvo com sucesso!</p>";
    } else {
        echo "<p style='color:red;'>Erro: " . $stmt->error . "</p>";
    }

    $stmt->close();
}


// Fechar a conexão
$conn->close();
?>
    
</head>
<body>
    <header class="navbar">
        <div class="logo">
            <img src="./img/logo.jpeg" alt="Logo EcoGestor"> <span>EcoGestor</span>
        </div>
        <nav class="nav-links">
            <a href="./index.php" class="nav-item">Home</a>
            <a href="#" class="nav-item active">Cadastro</a>
            <a href="./equipe.html" class="nav-item">Nossa equipe</a>
            
        </nav>
        <div class="auth-buttons">
            <a href="./perfil.html" class="btn-login">Login</a>
        </div>
    </header>

    <main class="content">
        <div class="card-cadastro">
            <h2 class="card-title">Cadastro do Material</h2>

            <form class="form-cadastro" id="formCadastro" method="POST" action="">
                <div class="form-group">
                    <label for="nome">Nome:</label>
                    <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required>
                </div>
                
                <div class="form-group">
                    <label for="endereco">Endereço:</label>
                    <input type="text" id="endereco" name="endereco" placeholder="Digite seu endereço" required>
                </div>

                <div class="form-group">
                    <label for="contato">Contato:</label>
                    <input type="tel" id="contato" name="contato" placeholder="(00) 00000-0000" maxlength="15" required>
                </div>
                
                <div class="form-group">
                    <label for="categoria">Categoria do Material:</label>
                    <select id="categoria" name="categoria" required>
                        <option value="" disabled selected>Selecione a categoria</option>
                        <option value=1>Plástico</option>
                        <option value=2>Papel</option>
                        <option value=3>Vidro</option>
                        <option value=4>Metal</option>
                        <option value=5>Outros</option>
                        </select>

                        
                </div>
                 <div class="form-group">
                    <label for="senha">Senha:</label>
                    <input type="tel" id="senha" name="senha" placeholder="" maxlength="15" required>
                </div>

                <button type="submit" class="btn-submit">Cadastrar</button>
            </form>
        </div>
    </main>

    <script src="./cadastro.js"></script>
</body>
</html>
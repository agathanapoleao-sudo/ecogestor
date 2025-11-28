document.addEventListener('DOMContentLoaded', () => {
    const inputContato = document.getElementById('contato');
    const formCadastro = document.getElementById('formCadastro');

    // Função para aplicar a máscara de telefone (00) 00000-0000
    const handlePhone = (event) => {
        let input = event.target
        input.value = phoneMask(input.value)
    }

    const phoneMask = (value) => {
        if (!value) return ""
        // 1. Remove tudo que não é dígito
        value = value.replace(/\D/g, '') 
        // 2. Coloca parênteses em volta dos primeiros dois dígitos (DDD)
        value = value.replace(/^(\d{2})(\d)/g, "($1) $2")
        // 3. Coloca hífen entre o quinto e o sexto dígito (para celular 9XXXX-XXXX)
        // Se a string tiver 11 dígitos no total (com o 9º dígito), a máscara será (00) 00000-0000
        // Se tiver 10 dígitos (sem o 9º dígito), será (00) 0000-0000
        value = value.replace(/(\d)(\d{4})$/, "$1-$2") 
        return value
    }

    // Adiciona o evento para aplicar a máscara a cada tecla digitada
    inputContato.addEventListener('keyup', handlePhone);

    // Exemplo de manipulação do formulário (você deve substituir por sua lógica de backend)
    /*formCadastro.addEventListener('submit', (event) => {
        //event.preventDefault(); // Impede o envio padrão do formulário

        // Pega os valores dos campos
        const nome = document.getElementById('nome').value;
        const endereco = document.getElementById('endereco').value;
        const contato = document.getElementById('contato').value;
        const categoria = document.getElementById('categoria').value;

        // Validação simples (apenas para demonstração)
        if (nome && endereco && contato && categoria) {
            console.log('Dados do Cadastro:');
            console.log(`Nome: ${nome}`);
            console.log(`Endereço: ${endereco}`);
            console.log(`Contato: ${contato}`);
            console.log(`Categoria: ${categoria}`);

            alert(`Material cadastrado com sucesso!\nNome: ${nome}`);
            
            // Limpar formulário após o cadastro
            formCadastro.reset();
        } else {
            alert('Por favor, preencha todos os campos!');
        }
    });*/
});
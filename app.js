const { MongoClient } = require('mongodb');

// 1. Configuração da Conexão
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);
const dbName = 'loja';

async function rodarExercicio() {
    try {
        // Conectar ao servidor
        await client.connect();
        console.log("Conectado com sucesso ao MongoDB!");
        
        const db = client.db(dbName);
        const colecao = db.collection('produtos');

        // 2. Inserir (Create) - Equivalente ao insertMany
        const novosProdutos = [
            { "nome": "Notebook", "preco": 3500.00, "estoque": 10, "categoria": "eletronicos" },
            { "nome": "Mouse", "preco": 150.00, "estoque": 50 }
        ];
        await colecao.insertMany(novosProdutos);
        console.log("Produtos inseridos!");

        // 3. Consultar (Read)
        const produtosCaros = await colecao.find({ "preco": { $gt: 1000 } }).toArray();
        console.log("Produtos acima de 1000 reais:", produtosCaros);

        // 4. Atualizar (Update)
        await colecao.updateOne({ "nome": "Mouse" }, { $set: { "preco": 180.00 } });
        console.log("Preço do mouse atualizado!");

        // 5. Remover (Delete)
        await colecao.deleteMany({ "estoque": 0 });
        console.log("Produtos sem estoque removidos!");

    } finally {
        // Fechar conexão
        await client.close();
    }
}

rodarExercicio();
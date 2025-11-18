-- Inserir administrador padrão
INSERT INTO administradores (usuario, senha) 
VALUES ('admin', '1234')
ON CONFLICT (usuario) DO NOTHING;

-- Inserir alguns usuários de exemplo
INSERT INTO usuarios (nome, email, senha, cpf, telefone, endereco) 
VALUES 
    ('João Silva', 'joao@email.com', 'senha123', '123.456.789-00', '(11) 98765-4321', 'Rua A, 123'),
    ('Maria Santos', 'maria@email.com', 'senha456', '987.654.321-11', '(11) 97654-3210', 'Rua B, 456')
ON CONFLICT (email) DO NOTHING;

-- Inserir alguns quartos de exemplo
INSERT INTO quartos (numero, tipo, preco, disponivel) 
VALUES 
    (101, 'Simples', 100.00, TRUE),
    (102, 'Duplo', 150.00, TRUE),
    (103, 'Suíte', 250.00, FALSE)
ON CONFLICT (numero) DO NOTHING;

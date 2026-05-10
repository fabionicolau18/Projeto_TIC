USE filmes_db;

-- Tabela 1: Utilizadores
CREATE TABLE utilizadores (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    idioma VARCHAR(20) DEFAULT 'pt',
    modo_escuro BOOLEAN DEFAULT 0
);

-- Tabela 2: Filmes
CREATE TABLE filmes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(150) NOT NULL,
    ano INT NOT NULL,
    genero VARCHAR(50) NOT NULL,
    sinopse TEXT
);

-- Tabela 3: Avaliações
CREATE TABLE avaliacoes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    id_utilizador INT NOT NULL,
    id_filme INT NOT NULL,
    nota INT CHECK (nota BETWEEN 1 AND 5),
    favorito BOOLEAN DEFAULT 0,
    FOREIGN KEY (id_utilizador) REFERENCES utilizadores(id),
    FOREIGN KEY (id_filme) REFERENCES filmes(id)
);


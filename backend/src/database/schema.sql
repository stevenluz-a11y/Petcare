CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE cargo_func (
    id   uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome text NOT NULL
);

CREATE TABLE funcionarios (
    id       uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome     text NOT NULL,
    email    text NOT NULL UNIQUE,
    senha    text NOT NULL,
    id_cargo uuid REFERENCES cargo_func(id)
);

CREATE TABLE clientes (
    id       uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome     text NOT NULL,
    telefone varchar(11) NOT NULL,
    idade    integer NOT NULL,
    email    text NOT NULL UNIQUE
);

CREATE TABLE animais (
    id   uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome text NOT NULL
);

CREATE TABLE pet_dono (
    id         uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_animal  uuid NOT NULL REFERENCES animais(id)  ON DELETE CASCADE,
    id_cliente uuid NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
    UNIQUE (id_animal, id_cliente)
);

CREATE TABLE estoque (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome        text NOT NULL,
    descricao   text,
    quantidade  integer NOT NULL,
    valor       real NOT NULL,
    dt_criacao  date NOT NULL DEFAULT now(),
    dt_att      date,
    dt_validade date
);

CREATE TABLE frotas (
    id     uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    marca  text NOT NULL,
    modelo text NOT NULL
);

CREATE TABLE parceiros (
    id   uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome text NOT NULL
);

CREATE TABLE aumigo (
    id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    dt_inicio   date NOT NULL DEFAULT now(),
    dt_fim      date,
    status      boolean NOT NULL,
    id_parceiro uuid NOT NULL REFERENCES parceiros(id)
);

CREATE TABLE servicos (
    id   uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome text NOT NULL
);

CREATE TABLE coletas (
    id         uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    dt_coleta  date NOT NULL DEFAULT now(),
    endereco   text NOT NULL,
    id_cliente uuid NOT NULL REFERENCES clientes(id),
    id_animal  uuid NOT NULL REFERENCES animais(id)
);

CREATE TABLE consultas (
    id         uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    data       date NOT NULL,
    id_animal  uuid NOT NULL REFERENCES animais(id),
    id_medico  uuid NOT NULL REFERENCES funcionarios(id),
    id_servico uuid NOT NULL REFERENCES servicos(id)
);

CREATE TABLE vendas (
    id             uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    id_item        uuid NOT NULL REFERENCES estoque(id),
    id_funcionario uuid NOT NULL REFERENCES funcionarios(id),
    id_cliente     uuid NOT NULL REFERENCES clientes(id),
    data           date NOT NULL DEFAULT now()
);

CREATE TABLE registro_ponto (
    id             uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    data           date NOT NULL,
    id_funcionario uuid NOT NULL REFERENCES funcionarios(id)
);

CREATE TABLE logs_sistema (
    id             uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    op_realizada   text NOT NULL,
    descricao      text NOT NULL,
    data           date NOT NULL DEFAULT now(),
    id_funcionario uuid NOT NULL REFERENCES funcionarios(id)
);

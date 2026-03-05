"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Descritor {
    descrever(empresa) {
        let descricao = "";
        descricao +=
            `Razão Social: ${empresa.razaoSocial}
Nome Fantasia: ${empresa.nomeFantasia}
CNPJ: ${empresa.cnpj}
Endereco
Rua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} Número: ${empresa.endereco.numero}

Funcionários:`;
        empresa.funcionarios.forEach(funcionario => {
            descricao +=
                `
Nome: ${funcionario.nome}
Matrícula: ${funcionario.matricula}
CPF: ${funcionario.cpf}
Rua: ${funcionario.endereco.rua} Bairro: ${funcionario.endereco.bairro} Cidade: ${funcionario.endereco.cidade} Número: ${funcionario.endereco.numero}
`;
        });
        console.log(descricao);
    }
}
exports.default = Descritor;

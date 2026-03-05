"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Empresa {
    constructor(funcionarios, razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial,
            this.nomeFantasia = nomeFantasia,
            this.cnpj = cnpj,
            this.endereco = endereco;
        this.funcionarios = funcionarios;
    }
}
exports.default = Empresa;

import Endereco from "./Endereco"
import Funcionario from "./Funcionario"

export default class Empresa {
    razaoSocial: string
    nomeFantasia: string
    cnpj: string
    endereco: Endereco
    funcionarios: Funcionario[]

    constructor(funcionarios: Funcionario[], razaoSocial: string, nomeFantasia: string, cnpj: string, endereco: Endereco) {
        this.razaoSocial = razaoSocial,
        this.nomeFantasia = nomeFantasia,
        this.cnpj = cnpj,
        this.endereco = endereco
        this.funcionarios = funcionarios
    }
}
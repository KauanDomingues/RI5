import Descritor from "./descritorEmpresa";
import Empresa from "./Empresa";
import Endereco from "./Endereco";
import Funcionario from "./Funcionario";
import Telefone from "./Telefone";

let endereco = new Endereco(123, "R. Martins Sales", "Morumbi", "São Paulo")
let telefone = new Telefone("012", "9-8132-3523")
let funcionario1 = new Funcionario("Mário Valverde", "245266234", "632-672-345-26", endereco, telefone)
let funcionario2 = new Funcionario("Iris Dias", "52367253", "934-623-783-23", endereco, telefone)
let funcionarios = [funcionario1, funcionario2]
let empresa = new Empresa(funcionarios, "DEF LTDA.", "FJ Motocicletas", "352-623-764-234-8", endereco)

let descritor = new Descritor()
descritor.descrever(empresa)

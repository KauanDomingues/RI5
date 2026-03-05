"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const descritorEmpresa_1 = __importDefault(require("./descritorEmpresa"));
const Empresa_1 = __importDefault(require("./Empresa"));
const Endereco_1 = __importDefault(require("./Endereco"));
const Funcionario_1 = __importDefault(require("./Funcionario"));
const Telefone_1 = __importDefault(require("./Telefone"));
let endereco = new Endereco_1.default(123, "R. Martins Sales", "Morumbi", "São Paulo");
let telefone = new Telefone_1.default("012", "9-8132-3523");
let funcionario1 = new Funcionario_1.default("Mário Valverde", "245266234", "632-672-345-26", endereco, telefone);
let funcionario2 = new Funcionario_1.default("Iris Dias", "52367253", "934-623-783-23", endereco, telefone);
let funcionarios = [funcionario1, funcionario2];
let empresa = new Empresa_1.default(funcionarios, "DEF LTDA.", "FJ Motocicletas", "352-623-764-234-8", endereco);
let descritor = new descritorEmpresa_1.default();
descritor.descrever(empresa);

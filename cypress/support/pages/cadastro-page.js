import { elLogin } from "../elements/login-elements"; 
import { elCadastro } from "../elements/cadastro-elements";
import utils from "../utils/utils";


class cadastroPage {

    

    preencherDadosUsuario() {

        utils.clicarBotao(elLogin.btn_cadastro)

        utils.validarTextos(elCadastro.place_nome, 'Nome')
        utils.validarTextos(elCadastro.place_sobrenome, 'Sobrenome')
        utils.validarTextos(elCadastro.place_cpf, 'CPF')
        utils.validarTextos(elCadastro.place_data_nascimento, 'Data de nascimento')
        utils.validarTextos(elCadastro.place_telefone, 'Telefone')
        utils.validarTextos(elCadastro.place_sexo, 'Sexo')
        utils.validarTextos(elCadastro.place_forma_tratamento, 'Forma de tratamento')
        utils.validarTextos(elCadastro.secao_endereco, 'Endereco completo')  
        utils.validarTextos(elCadastro.place_cep, 'CEP')
        utils.validarTextos(elCadastro.place_rua, 'Rua')
        utils.validarTextos(elCadastro.place_numero, 'Numero')
        utils.validarTextos(elCadastro.place_complemento, 'Complemento')
        utils.validarTextos(elCadastro.place_bairro, 'Bairro')
        utils.validarTextos(elCadastro.place_cidade, 'Cidade')
        utils.validarEstados()
        utils.validarTextos(elCadastro.place_preferencia, 'Preferencias')
        utils.validarTextos(elCadastro.place_email, 'E-mail')
        utils.validarTextos(elCadastro.place_senha, 'Senha')
    }

} export default new cadastroPage();
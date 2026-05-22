import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import cadastroPage from "../pages/cadastro-page";


Given('clicar no botão de cadastro', () => {

    cadastroPage.preencherDadosUsuario();
});


import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import loginPage from "../pages/login-page";

Given('que o usuário esteja na página de login', () => {

    loginPage.acessarQATest()
});
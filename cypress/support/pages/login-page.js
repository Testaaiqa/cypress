class loginPage {

    acessarQATest() {
        cy.fixture('data').then((data) => {
            cy.visit(data.url_front)
        })
    }
} export default new loginPage();
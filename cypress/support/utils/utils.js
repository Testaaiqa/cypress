const faker = require('faker-br');

const estados = [
    'Selecione o estado',
    'Acre',
    'Alagoas',
    'Amapa',
    'Amazonas',
    'Bahia',
    'Ceara',
    'Distrito Federal',
    'Espirito Santo',
    'Goias',
    'Maranhao',
    'Mato Grosso',
    'Mato Grosso do Sul',
    'Minas Gerais',
    'Para',
    'Paraiba',
    'Parana',
    'Pernambuco',
    'Piaui',
    'Rio de Janeiro',
    'Rio Grande do Norte',
    'Rio Grande do Sul',
    'Rondonia',
    'Roraima',
    'Santa Catarina',
    'Sao Paulo',
    'Sergipe',
    'Tocantins'
]

class utils {

    clicarBotao(elemento) {

        cy.get(elemento)
            .should('be.visible')
            .should('be.enabled')
            .click()
    }

    gerarDadosRadomicos() {

        const nome = faker.name.firstName();
        const sobrenome = faker.name.lastName();
        const cpf = faker.br.cpf();
        const data_nascimento = faker.date.past(30, new Date('2002-01-01')).toLocaleDateString('pt-BR');
        const telefone = faker.phone.phoneNumber('119########');
        const email = faker.internet.email(nome, sobrenome);
        const senha = faker.internet.password(8);
        return { nome, sobrenome, cpf, data_nascimento, telefone, email, senha };
    }

    preencherCampoInput(elemento, valor) {

        cy.get(elemento)
            .should('be.visible')
            .should('be.enabled')
            .type(valor)
    }

    validarTextos(elemento, texto) {

        if (Array.isArray(texto)) {
            cy.get(elemento).each(($el, index) => {
                cy.wrap($el)
                    .should('be.visible')
                    .should('have.text', texto[index])
            })
        } else {
            cy.get(elemento)
                .should('be.visible')
                .should('have.text', texto)
        }
    }

    validarEstados() {

        cy.get('select option').then(($options) => {
            const valoresSelect = $options.toArray().map(el => el.textContent)
            
            const faltando = estados.filter(e => !valoresSelect.includes(e))
            const extras = valoresSelect.filter(e => !estados.includes(e))
            
            if (faltando.length > 0) {
                cy.log(`✗ Estados faltando: ${faltando.join(', ')}`)
            }
            if (extras.length > 0) {
                cy.log(`✗ Estados extras/incorretos: ${extras.join(', ')}`)
            }
            
            expect(valoresSelect).to.deep.eq(estados)
            cy.log(`✓ Estados validados com sucesso: ${valoresSelect.length} itens`)
        })
    }

} export default new utils();   
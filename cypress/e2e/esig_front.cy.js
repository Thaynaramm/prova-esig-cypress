/// <reference types="cypress" />

describe("Prova ESIG - Front-end", () => {

  it("Fluxo completo: Cadastrar, Validar e Localizar", () => {

    cy.viewport(1280, 720);

    // Acessa o site ignorando readyState(Etapas de carregamento)
    cy.visit("https://www.grocerycrud.com/v1.x/demo/my_boss_is_in_a_hurry/bootstrap", {
      timeout: 120000,
      failOnStatusCode: false,
      pageLoadTimeout: 120000,
      //Aqui forço o readState (o GroceryCRUD não dispara o evento load, é um evento do navegador que indica que acabou o carregamento
      // e o Cypress trava)
      onBeforeLoad(win) {
        Object.defineProperty(win.document, "readyState", {
          get: () => "complete",
        });
      },
    });

    // Troca o tema
    cy.get("#switch-version-select").select("Bootstrap V4 Theme");
    cy.wait(500);

    // Carregar a tabela
    cy.get("table tbody tr").should("have.length.at.least", 1);

    // Abre o formulário
    cy.wait(300);
    cy.contains("Add Record").click({ force: true });

    // Preenche o formulário
    cy.get("#field-customerName").type("Teste ESIG");
    cy.get("#field-contactLastName").type("Monteiro");
    cy.get("#field-contactFirstName").type("Thaynara");
    cy.get("#field-phone").type("84 9999-9999");
    cy.get("#field-addressLine1").type("Rua Bronzita, 2002");
    cy.get("#field-addressLine2").type("Lagoa Nova");
    cy.get("#field-city").type("Natal");
    cy.get("#field-state").type("RN");
    cy.get("#field-postalCode").type("59000-000");
    cy.get("#field-country").type("Brasil");
    cy.get("#field-salesRepEmployeeNumber").type("Fixter");
    cy.get("#field-creditLimit").type("200");

  // Salvar cadastro
 cy.get("#form-button-save").click();

 // Validação do cadastro
 cy.contains("Your data has been successfully stored")
  .should("be.visible");

  // VOLTA PARA A LISTA
   cy.contains("Go back to list").should("be.visible").click();
   cy.wait(1200); // espera a tabela realmente recarregar

  // Filtra o registro criado
    cy.get("table.table").should("be.visible");

    cy.get('input[placeholder="Search CustomerName"]', { timeout: 30000 })
      .should("exist")
      .and("be.visible")
      .clear()
      .type("Teste ESIG");

    cy.contains("Teste ESIG", { timeout: 15000 }).should("exist");

    cy.screenshot("final-do-teste");
    
    // FECHA O NAVEGADOR
    cy.wait(1000);
    cy.window().then((win) => {
      win.close();
    });

  }); 

});

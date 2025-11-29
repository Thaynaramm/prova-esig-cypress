Prova ESIG (Automação Cypress) 

🔗 URL utilizada no teste:
https://www.grocerycrud.com/v1.x/demo/my_boss_is_in_a_hurry/bootstrap-v4

Automação E2E realizada com Cypress simulando o fluxo completo no sistema Grocery CRUD Demo, incluindo:

-Cadastro de cliente

-Validação de sucesso

-Localização do registro


Tecnologias

Cypress 13.7.3
JavaScript
Node.js 18

Navegadores: Edge

Funcionalidades Automatizadas

Navegação para a aplicação ignorando o erro do evento load

Troca de tema para Bootstrap V4 Theme
Cadastro completo de um cliente
Pesquisa e validação de criação
Validação das mensagens de sucesso em cada etapa

Mapa Simplificado de IDs e Selectors Utilizados

Troca de Tema
Elemento	Seletor
Selecionar tema	#switch-version-select

Formulário – Campos do Cliente
Campo	ID
Customer Name	#field-customerName
Contact Last Name	#field-contactLastName
Contact First Name	#field-contactFirstName
Phone	#field-phone
Address Line 1	#field-addressLine1
Address Line 2	#field-addressLine2
City	#field-city
State	#field-state
Postal Code	#field-postalCode
Country	#field-country
Sales Rep Employee Number	#field-salesRepEmployeeNumber
Credit Limit	#field-creditLimit
Deleted	#field-deleted

🔘 Botões Principais
Ação	Seletor
Salvar registro	#form-button-save
Voltar para lista	"Go back to list"
Excluir	"Delete"
Confirmar exclusão	"Delete!"

📑 Tabela e Pesquisa
Elemento	Seletor
Lista de registros	table tbody tr
Campo de busca (nome)	input[placeholder="Search CustomerName"]


🟩 Mensagens Validadas no Fluxo

Cadastro:
Your data has been successfully stored into the database.

Atualização (edição):
Your data has been successfully updated.

Exclusão:
Your data has been successfully deleted from the database.

👩‍💻 Autora:
Thaynara S. Monteiro
Analista de Teste Pleno–  (Cypress)
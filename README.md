# 🧪 Testes Automatizados de Alerts e Confirms com Cypress

Este projeto demonstra a automação de testes para **interações com alerts e confirms** em aplicações web utilizando **Cypress**, abordando cenários que envolvem manipulação de eventos do browser.

O foco é evidenciar domínio em testes de comportamentos nativos do navegador, incluindo validação de mensagens e controle de fluxo baseado na interação do usuário.

---

## 🎯 Objetivo

Validar o comportamento correto de:

* Alerts simples (`window.alert`)
* Confirms (`window.confirm`)
* Ações do usuário (OK / Cancel)
* Mensagens exibidas após interação

---

## 🏗️ Arquitetura do Projeto

### 📁 `fixtures`

Arquivo com dados utilizados nos testes.

* `fixture.json`:

  * `alertmsg`
  * `alertmsgconfir`
  * `alertmsgconfirN`

✔ Centraliza dados
✔ Facilita manutenção

---

### 📁 `commands`

Custom commands criados para abstrair lógica de validação:

* `cy.validateAlert(message)`
* `cy.validateConfirm(message, action)`

✔ Encapsula eventos do browser
✔ Evita repetição de código
✔ Aumenta legibilidade dos testes

---

### 📁 `e2e`

Arquivo principal de testes:

* `alert.cy.js`

---

## 🧪 Cenários de Teste

### 🔔 Alert simples

* Valida mensagem exibida no `window.alert`
* Dispara o alert via clique no botão

```js
cy.validateAlert(alertmsg)
cy.get('#alertBtn').click()
```

✔ Garante que o alert contém o texto esperado

---

### ✅ Confirm - Ação OK

* Intercepta o `window.confirm`
* Simula clique em **OK**
* Valida mensagem exibida na tela após confirmação

```js
cy.validateConfirm(alertmsgconfir, true)
cy.get('#confirmBtn').click()
```

✔ Verifica fluxo positivo

---

### ❌ Confirm - Ação Cancel

* Intercepta o `window.confirm`
* Simula clique em **Cancel**
* Valida mensagem alternativa exibida

```js
cy.validateConfirm(alertmsgconfir, false)
```

✔ Verifica fluxo negativo
✔ Garante comportamento correto para decisão do usuário

---

## 🧠 Boas Práticas Aplicadas

* Uso de **fixtures** para dados dinâmicos
* Criação de **custom commands** para eventos do browser
* Separação de responsabilidades
* Testes independentes com `beforeEach`
* Validação de diferentes fluxos (positivo e negativo)
* Testes de comportamento real do usuário

---

## 🔍 Técnicas Utilizadas

* Interceptação de eventos nativos:

  * `window:alert`
  * `window:confirm`

* Controle de comportamento:

  * Simulação de ações do usuário (OK / Cancel)

* Asserções:

  * `should('contain', ...)`

---

## 📌 Diferenciais do Projeto

Este projeto demonstra conhecimentos além do básico:

* Manipulação de eventos nativos do navegador
* Testes de fluxo condicional baseado em interação
* Abstração de lógica com commands customizados
* Clareza e organização do código

---
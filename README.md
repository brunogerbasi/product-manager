# Product Manager – Documentação Técnica Simplificada

## 1. Visão geral

Este projeto é uma aplicação de gerenciamento de produtos construída com **Next.js** e **React**.

Projeto publicado: 
https://crudproducts-1wab.vercel.app/

---

## 2. Principais tecnologias e motivos

### Next.js (App Router)
- Utilizado por ser o padrão moderno do ecossistema React.
- Permite **Server Components**, melhor performance inicial e organização clara de rotas.
- Facilita testes de páginas como funções assíncronas (`page.tsx`).

### React
- Base da interface da aplicação.
- Componentes pequenos e reutilizáveis para filtros, cards, formulário e paginação.

### Zustand
- Utilizado como **estado global** da aplicação.
- Escolhido por:
  - Menos verboso em comparação ao Redux
  - Configuração simples
  - Facilidade de manutenção em projetos pequenos e médios

O Zustand é responsável por centralizar:
- Lista de produtos
- Filtros (categoria, busca, faixa de preço e ordenação)
- Paginação
- Estado do formulário
- Controle de abertura e fechamento do modal

### Tailwind CSS
- Usado para estilização rápida e consistente.

---

## 3. Gerenciamento de estado

### Produtos
- Lista de produtos
- Filtros (categoria, busca, preço, ordenação)
- Paginação

Todo esse estado é centralizado no **Zustand**, permitindo que múltiplos componentes compartilhem dados sem acoplamento direto.

### Formulário e Modal
- Estado do modal (aberto/fechado)
- Produto em edição

---

## 4. Testes

### Jest + Testing Library

Foi configurado ao menos um **snapshot test da página inicial**, com os seguintes objetivos:
- Garantir que a estrutura principal da UI não mude de forma inesperada
- Validar a renderização correta da página sem dependências externas

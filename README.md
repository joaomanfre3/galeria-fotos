# 🖼️ Galeria de Fotos

Uma galeria de fotos bonitas em grade, com visualização em tela cheia, navegação, busca por autor, favoritos e download. Imagens gratuitas, sem cadastro.

![Next.js](https://img.shields.io/badge/Next.js-000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Server Actions](https://img.shields.io/badge/Server_Actions-000?logo=nextdotjs&logoColor=white)

## O que faz

- **Grade de fotos** responsiva, de 2 a 4 colunas conforme a tela
- **Tela cheia (lightbox)** com navegação por setas e pelo teclado
- **Busca por autor** entre as fotos carregadas
- **Favoritos** salvos no navegador, com filtro "só favoritas"
- **Download / abrir** a foto original
- **Carregar mais** pra trazer novas páginas de fotos
- 100% **responsivo**

## O diferencial técnico

As fotos vêm do [Lorem Picsum](https://picsum.photos/) por uma **Next.js Server Action** (`app/actions.ts`): o servidor busca a lista, o navegador não chama a API direto, e cada imagem é pedida no tamanho certo (miniatura quadrada na grade, versão grande na tela cheia). É **gratuito e sem token**, então roda na Vercel sem variável de ambiente.

## Stack

Next.js 16 (App Router + Server Actions) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide. Sem banco — só os favoritos ficam no `localStorage`.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:3000`.

## Deploy

Pronto pra Vercel — importe o repositório, build padrão (`next build`), zero variáveis de ambiente.

---

Feito por [@joaomanfre3](https://github.com/joaomanfre3).

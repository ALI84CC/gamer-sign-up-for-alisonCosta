# Frontend Mentor - Gamer sign-up form solution

Esta é uma solução para o desafio [Gamer sign-up form no Frontend Mentor](https://frontendmentor.io).

## Visão Geral

### O Desafio

Os usuários devem ser capazes de:

- Preencher o formulário com callsign, e-mail, senha, confirmação de senha e aceitar os termos.
- Visualizar mensagens de validação para campos obrigatórios, formato/tamanho de callsign inválido, e-mail incorreto, senha curta (<8 caracteres), senhas que não coincidem ou termos não marcados.
- Alternar a visibilidade de cada senha com o botão de exibição (olho).
- Acompanhar a medidor de força da senha em tempo real (`Weak`, `Fair`, `Good`, `Strong`).
- Ver o estado de envio (`Transmitting_`) e a mensagem de sucesso subsequente.
- Navegar 100% via teclado com suporte a leitores de tela (acessibilidade).
- Visualizar o layout responsivo para diferentes tamanhos de tela.

### Links

- Solution URL: [https://github.com/ALI84CC/gamer-sign-up-for-alisonCosta](https://github.com/ALI84CC/gamer-sign-up-for-alisonCosta)
- Live Site URL: [https://gamer-sign-up-for-alison-costa.vercel.app/](https://gamer-sign-up-for-alison-costa.vercel.app/)


## Processo

### Tecnologias Utilizadas

- HTML5 Semântico e Atributos de Acessibilidade (`aria-live`, `aria-invalid`)
- [React](https://reactjs.org)
- [TypeScript](https://typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

### O que foi aprendido

- **Validação e UX:** Gatilhos inteligentes no `onBlur` e revalidação dinâmica no `onChange`.
- **Acessibilidade:** Foco automático no primeiro campo com erro e manutenção de contraste adequado.
- **Algoritmo de Senha:** Lógica em tempo real para cálculo de pontuação de complexidade.

## Autor

- GitHub - [@ALI84CC](https://github.com/ALI84CC)
- Frontend Mentor - [@ALI84CC](https://frontendmentor.io)

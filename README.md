# HOSHI — site institucional (primeira versão)

## Como visualizar
Abra `index.html` em um navegador moderno. Não é necessário instalar dependências nem executar build.

## Estrutura
- `index.html`: conteúdo semântico, metadados e estrutura das páginas/seções.
- `styles.css`: design system, componentes e responsividade.
- `script.js`: menu mobile, animações de entrada e formulário de contato.
- `assets/`: capturas de projetos fornecidas nesta conversa.

## Funcionalidades implementadas
- Navegação desktop e menu mobile.
- Seções de serviços, projetos, processo, FAQ e contato.
- Links externos para os dois projetos.
- Formulário com validação nativa que prepara uma mensagem e abre o WhatsApp comercial HOSHI.
- Metadados básicos, Open Graph e dados estruturados Organization.
- Respeito à preferência `prefers-reduced-motion`.

## Limitações e itens pendentes antes da publicação
- Não há backend, banco de dados, CRM ou armazenamento de leads. O formulário abre o WhatsApp.
- O domínio ainda precisa ser escolhido e configurado.
- Não há logo vetorial nem arquivo oficial da mascote; o wordmark tipográfico e a assinatura abstrata são provisórios.
- Confirmar autorização para exibir os projetos e suas imagens.
- Validar em dispositivos reais, executar auditoria Lighthouse, revisar links e testar WhatsApp em iOS/Android.
- Confirmar escopo e funcionalidades efetivamente entregues em cada case antes de publicar afirmações técnicas.
- Revisar textos legais e política de privacidade conforme a operação real.

## Publicação
Pode ser hospedado como site estático em Vercel, Netlify ou hospedagem compatível. Para domínio próprio, configurar DNS após escolher o endereço.

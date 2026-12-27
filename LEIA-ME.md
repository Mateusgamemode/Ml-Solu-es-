# Site ML Solucoes

## Estrutura
- index.html  (estrutura HTML do site)
- script.js   (interações e dados do site)
- styles.css  (estilos do site)
- imagens/    (fotos do carrossel e do site; veja LEIA-ME.txt dentro da pasta)

## Publicar no Cloudflare Pages
1. Painel do Cloudflare > Workers & Pages > Create > Pages > Upload assets.
2. Envie a PASTA ml-solucoes-site (o arquivo principal deve se chamar index.html).
3. Para atualizar depois, envie a pasta de novo (novo deployment).
4. Se a pagina nao mudar, force a atualizacao no navegador (Ctrl+F5).

## Antes de publicar
- Edite os textos provisórios e dados de contato no index.html.
- Configure o numero de WhatsApp no script.js e confira as fotos do carrossel no index.html.
- Confira as fotos na pasta imagens/.
- Adicione no <head> a tag <link rel="canonical" href="https://SEU-DOMINIO/"> quando tiver o dominio.

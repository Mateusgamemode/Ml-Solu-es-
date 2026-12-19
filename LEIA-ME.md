# Site ML Solucoes

## Estrutura
- index.html  (estrutura HTML e JavaScript do site)
- styles.css  (estilos do site)
- imagens/    (fotos; veja LEIA-ME.txt dentro da pasta)
- videos/     (video do carrossel do topo)

## Publicar no Cloudflare Pages
1. Painel do Cloudflare > Workers & Pages > Create > Pages > Upload assets.
2. Envie a PASTA ml-solucoes-site (o arquivo principal deve se chamar index.html).
3. Para atualizar depois, envie a pasta de novo (novo deployment).
4. Se a pagina nao mudar, force a atualizacao no navegador (Ctrl+F5).

## Antes de publicar, procure no index.html por:
- [EDITAR]  textos e dados a confirmar (telefone, e-mail, regiao, FAQ, depoimentos, atendentes)
- [IMAGEM]  onde entram as fotos
- [VIDEO]   onde entra o video
- const NUM e const ATEND  numeros de WhatsApp
- Adicione no <head> a tag <link rel="canonical" href="https://SEU-DOMINIO/"> quando tiver o dominio.

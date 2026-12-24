# Página Limpa: eliezioimoveis.com.br e ezbrokers.com.br

Plugin de WordPress com uma página inicial e uma busca de imóveis mais simples. O mesmo arquivo (`ez-pagina-limpa.zip`) serve nos dois sites: ele reconhece o tema (WPResidence ou RealHomes) sozinho.

## Instalar

1. Faça um backup do site.
2. No painel: Plugins > Adicionar novo > Enviar plugin > escolha `ez-pagina-limpa.zip` > Instalar > Ativar. Os visitantes continuam vendo a página antiga.
3. Configurações > Página Limpa > **Ver prévia**. Confira no celular também.
4. Gostou? **Colocar a página nova no ar**. Para desfazer: **Voltar para a página antiga**.

## O que ele não faz

Não altera páginas, imóveis, menus nem o tema. As páginas de cada imóvel, o blog e o contato continuam como estão. Se a página nova der erro ao montar, a antiga aparece no lugar.

## Arquivos

- `ez-pagina-limpa.php`: decide quando mostrar a página nova e mantém SEO e medição (Google Ads, Tag Manager)
- `dados.php`: textos, links e leitura dos imóveis de cada site
- `pagina.php` e `estilo.css`: a página
- `admin.php`: tela de configurações

Depois de editar a pasta, gere o zip de novo: `zip -r ez-pagina-limpa.zip ez-pagina-limpa`

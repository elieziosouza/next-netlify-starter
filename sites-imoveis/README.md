# Página Limpa: eliezioimoveis.com.br e ezbrokers.com.br

Plugin de WordPress com telas mais simples: página inicial, busca, página de cada imóvel e listas por região e bairro. O mesmo arquivo (`ez-pagina-limpa.zip`) serve nos dois sites: ele reconhece o tema (WPResidence ou RealHomes) sozinho.

## Instalar

1. Faça um backup do site.
2. No painel: Plugins > Adicionar novo > Enviar plugin > escolha `ez-pagina-limpa.zip` > Instalar > Ativar. Se já tinha a versão anterior, escolha substituir. Os visitantes continuam vendo o site antigo.
3. Em Configurações > Página Limpa, confira o WhatsApp e o e-mail que recebe os contatos e salve.
4. Clique em **Ver prévia** nas duas partes (página inicial e páginas de imóvel). Confira no celular também.
5. Coloque no ar uma parte de cada vez, em **Colocar a versão nova no ar**. Para desfazer: **Voltar para a versão antiga**.

## Cores

| | eliezioimoveis | EZ Brokers |
|---|---|---|
| Botões | `#250b39` | `#1db2ff` |
| Fundo escuro | `#250b39` e `#0d1b2a` | `#242044` |
| Dourado | `#c9a84c` | `#c7bb91` |
| Fundo claro | `#f6f6f6` | `#e7f6fd` |

Ficam nas primeiras linhas de `estilo.css`.

## O que ele não faz

Não altera páginas, imóveis, menus nem o tema. O blog, a página de contato, os imóveis montados no Elementor e os protegidos por senha continuam como estão. Se uma tela nova der erro ao montar, a antiga aparece no lugar.

A troca do telefone antigo no texto dos imóveis acontece só na tela; o texto salvo não muda.

## Arquivos

- `ez-pagina-limpa.php`: decide quando mostrar as telas novas e mantém SEO e medição (Google Ads, Tag Manager)
- `dados.php`: textos, links e leitura dos imóveis de cada site
- `pagina.php`, `imovel.php`, `lista.php`: as telas; `cabeca.php`, `pe.php` e `partes.php` são comuns a todas
- `contatos.php`: recebe os pedidos de contato
- `admin.php`: tela de configurações

Depois de editar a pasta, gere o zip de novo: `zip -r ez-pagina-limpa.zip ez-pagina-limpa`

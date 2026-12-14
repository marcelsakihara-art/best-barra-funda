# BEST Barra Funda · Tour interativo

Site estático em HTML, CSS e JavaScript. Todas as imagens do tour estão na pasta `assets/`. Funciona localmente sem internet. Rota e atendimento abrem serviços externos quando acionados.

## Abrir e apresentar

Extraia o ZIP mantendo a estrutura e abra `index.html` no navegador. Clique em **Iniciar tour** para abrir o modo imersivo. Após a publicação, o mesmo modo pode ser aberto diretamente acrescentando `#tour` ao endereço do site.

1. Na fachada, escolha **Entrar em 3D**. A maquete ilustrativa é aberta e tem paredes esquemáticas sobre o desenho da Econ. Gire arrastando ou com as setas curvas. Escolha um ambiente para mover a câmera sem sair da maquete. **Plantas 2D** mantém os desenhos e recortes originais.
2. Selecione a planta A, B ou C. Toque em um ponto ou escolha na lista de ambientes para ver a prévia. Abra o ambiente para ampliar o recorte e navegar entre os cômodos com as setas.
3. Use **Lazer** para explorar 13 perspectivas da Econ e **Bairro** para ver a região e traçar rota. Em **Falar sobre o BEST**, a seleção da planta segue para o atendimento.

O botão de fechar e a tecla Esc voltam à página. A página também mantém a navegação direta por plantas, lazer, implantação, localização e atendimento. As transições respeitam a configuração de movimento reduzido.

## Configurar o atendimento

Abra `config.js`. Com `whatsappNumber` vazio, o botão leva à página oficial da Econ. Para ativar o WhatsApp, salve um número autorizado com código do país e DDD, apenas dígitos. Ajuste `whatsappLabel` e `whatsappMessage` conforme o atendimento. O site acrescenta o tipo e a área da planta selecionada ao texto. A mensagem só é enviada se a pessoa confirmar no WhatsApp. O número configurado ficará visível no código público do site. `fallbackUrl` aceita URL HTTPS e `fallbackLabel` define o texto do atendimento alternativo.

## Hospedar no GitHub Pages

Com autorização para publicar e depois de confirmar com a Econ a edição vigente e o uso público das imagens, coloque o conteúdo de `best-tour/` na raiz de um repositório público, com `index.html`, `.nojekyll` e `assets/` no mesmo nível. No GitHub, abra **Settings → Pages**, escolha **Deploy from a branch**, selecione **main** e **/ (root)**, e salve. O endereço aparece na própria tela de Pages após a implantação. Abra-o e confira os links de rota e atendimento. Para uma demonstração sem exposição pública, use o pacote local.

[Documentação oficial do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Fontes e escopo

Imagens e dados do PDF `ECON_BESTBarraFunda_Book.pdf`, edição de setembro de 2026. A tabela usa páginas do arquivo, contando a capa como página 1.

| Conteúdo | Páginas do PDF |
| --- | --- |
| Vista aérea da região e pontos de referência | 3 |
| Fachada e endereço | 4 |
| Implantação | 5 |
| Perspectivas de lazer | 6–12 |
| Planta A · 42,17 m² · Torre A, final 01 | 13 |
| Planta B · 37,38 m² · Torre A, final 11 | 14 |
| Planta C · 37,30 m² · Torre A, final 06 | 14 |

Os desenhos são ilustrativos e as metragens identificam as plantas específicas dessa edição. A ficha do site institucional consultada listava 37 m² e 41 m² em seu resumo. Confira a versão comercial vigente com a incorporadora antes de divulgar. O book identifica o material como pesquisa de mercado e informa que a comercialização depende do registro de incorporação. O tour usa perspectivas e plantas 2D e não estima preços, disponibilidade, condições ou prazos. As imagens ampliadas de cada cômodo são recortes das plantas da Econ. O book fornecido não contém fotografias dos interiores de todas as tipologias, panoramas 360° ou modelos 3D. O vídeo de referência orientou a sequência de navegação e não integra o pacote.

## Validação

Verificado no Chrome em desktop, iPad emulado em retrato e paisagem, iPhone emulado e celular de 320 px. Os testes cobriram as três plantas e seus 21 marcadores, a galeria, as ampliações, o fechamento por teclado, o endereço da rota, o atendimento padrão e a geração do link de WhatsApp com número fictício, sem envio. O modo imersivo foi verificado nas mesmas telas, incluindo a sequência fachada → planta → prévia → ambiente, todos os 21 recortes, lazer, bairro e a passagem da tipologia para o contato. Também foi verificada a execução direto do arquivo e por HTTP em um subcaminho, como nos sites de projeto do GitHub Pages. A validação não incluiu Safari ou aparelhos físicos.

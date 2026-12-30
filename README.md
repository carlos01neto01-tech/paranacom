# Paranácom — site para GitHub Pages

Projeto estático completo, com HTML, CSS, JavaScript e assets locais. Não precisa de WordPress, banco de dados, npm, chave de API ou compilação.

## Publicar no GitHub

1. Extraia o ZIP.
2. Envie **todo o conteúdo da pasta**, incluindo `index.html`, `styles.css`, `app.js`, `.nojekyll` e `assets/`, para a raiz do repositório. Enviar somente o HTML deixa o site sem imagens e estilos.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch** e escolha `main` e `/(root)`.
5. Aguarde a publicação e abra o endereço fornecido pelo GitHub. O projeto usa caminhos relativos e também funciona em `usuario.github.io/nome-do-repositorio/`.
6. Ative **Enforce HTTPS** quando a opção estiver disponível. Não foi incluído `CNAME`, pois o domínio final ainda não foi informado.

## O que está funcionando

- Layout responsivo, conforme a direção dos layouts desktop e mobile enviados.
- Abertura original de 5,8 segundos, sem áudio, com neon, araucárias e montanhas. O vídeo é reproduzido uma vez; a imagem final serve de alternativa.
- Arte original da marca e entrada com subida, desfoque e flicker controlado em CSS. O vídeo pesado do letreiro foi substituído pelo efeito no navegador.
- Mapa vetorial dos **399 municípios**, a partir da malha do IBGE, com entrada em cascata da esquerda para a direita.
- Textos e cards com animação de entrada; as animações respeitam a preferência de movimento reduzido.
- Player oficial da TV Ingá no destaque e no modal centralizado, com fundo recuando. O player anterior é removido ao abrir o modal, evitando duas transmissões ativas.
- Seletor inicial de Maringá, Londrina, Mandaguari e Paranavaí.
- Roleta com seis opções e orientações próprias para Roku, Android TV, LG, Samsung, celular/tablet e navegador.
- Carrossel com dez programas e capas provenientes do site oficial da TV Ingá, armazenadas localmente.
- Contatos de atendimento, comercial e integração pelo WhatsApp informado: **(44) 99165-5252**.
- Perguntas frequentes, menu mobile, navegação por teclado e retorno de foco ao fechar o player.

## Configurar as outras cidades

Abra `assets/data/site-config.js`. Em `SITE.stations`, os campos `embed` de Londrina, Mandaguari e Paranavaí estão como `null` de propósito: os endereços não foram fornecidos. A interface identifica esses canais como **Em breve**; ela não usa o sinal de Maringá como se fosse o de outra cidade.

Para ativar um canal, informe o URL HTTPS oficial e autorizado do seu player no campo `embed`, o nome em `channel` e o site em `source`. Se o provedor for diferente, adicione seu domínio à lista `allowedPlayerHosts` **e** à diretiva `frame-src` da política de segurança no início de `index.html`.

O player de Maringá foi copiado da incorporação pública existente em `https://tvinga.com.br/`:

`https://player.jmvstream.com/avj/cYey2QwBA2cuR2rrqvlJc2cl2mPP2Z`

Não há cópia ou redistribuição do arquivo da transmissão; o site incorpora o player do fornecedor. Sua disponibilidade e eventuais regras de domínio continuam sob controle da emissora e do provedor.

## Conteúdo e links

- WhatsApp e mensagens: `assets/data/site-config.js`.
- Textos, perguntas frequentes e navegação: `index.html`.
- Aparência e pontos de adaptação para celular: `styles.css`.
- Comportamentos: `app.js`.
- Fontes, imagens, animação e ilustrações: `assets/`.
- Referência dos programas: `assets/data/programas.json`. Os cards não inventam datas de publicação.
- Os aplicativos de Smart TV não receberam links de loja inventados. A roleta orienta a consulta de compatibilidade pelo contato da emissora; navegador e celular abrem a transmissão.

## Prévia local

Se você tiver Node.js instalado, execute dentro desta pasta:

```sh
node scripts/serve.mjs
```

Abra `http://127.0.0.1:5173`. Para outra porta, use `node scripts/serve.mjs 5180`.

## Desempenho e segurança

- Imagens em WebP, dimensões declaradas, carregamento adiado fora da abertura e fontes locais com licença incluída.
- Nenhuma biblioteca de interface ou CDN de scripts em tempo de execução.
- Política de Segurança de Conteúdo no HTML: scripts locais, players em origens explícitas, bloqueio de plugins e de formulários não previstos.
- URLs de players validadas como HTTPS e pertencentes à lista de provedores permitidos.
- Conteúdo de diálogos criado com `textContent`; links externos usam `noopener noreferrer`.
- Nenhuma credencial, token, formulário de coleta, cadastro ou ferramenta própria de analytics incluída.
- GitHub Pages não substitui um backend. Proteções que dependem de cabeçalhos de resposta, como `frame-ancestors`, precisam de uma hospedagem/proxy que permita configurá-los; não foram falsamente declaradas em uma meta tag.
- Os textos de privacidade exibidos explicam apenas o funcionamento desta implementação; documentos institucionais completos podem ser vinculados posteriormente.

## Fontes dos assets

- Marca, imagem de contato e textura: materiais fornecidos/criados para a Paranácom nesta conversa.
- Abertura: arquivo original `Abertura-Paranacom.mp4` já disponível no computador.
- Mapa: API de Malhas Geográficas do IBGE, estado 41, municípios individualizados, qualidade simplificada.
- Programas e capas: site oficial da TV Ingá, com URLs registradas em `assets/data/programas.json`.
- Ilustrações de dispositivos: SVGs locais leves preparados para os painéis da roleta.
- Fonte Space Grotesk: pacote anterior da seção Onde assistir; licença em `assets/fonts/OFL-Space-Grotesk.txt`.

Referências de hospedagem e proteção: [HTTPS no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) e [CSP frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors).

Não foram feitas alterações no domínio, no site da TV Ingá ou em repositórios externos.

# Clínica ProLife

Site estático da Clínica ProLife, em Cedro/CE. Inclui especialidades, exames, cuidados avançados, Clube ProLife, equipe, localização e atendimento pelo WhatsApp.

## Executar localmente

```sh
python3 -m http.server 8080
```

Abra http://localhost:8080. Não há dependências, compilação ou banco de dados.

## Estrutura

- `index.html`: conteúdo da página e links oficiais.
- `assets/style.css`: identidade visual e responsividade.
- `assets/app.js`: menu móvel, expansão de especialidades, mapa e privacidade.
- `assets/fonts/`: fontes locais Cormorant Garamond e DM Sans.
- `licenses/`: licenças das fontes e ícones Lucide.

## Publicação

Publique o conteúdo da raiz em uma hospedagem estática. Os caminhos relativos também permitem usar GitHub Pages em um endereço de projeto. O arquivo `.nojekyll` mantém a publicação estática direta.

## Conteúdo e validação

Três versões PNG transparentes da marca fornecidas pelo solicitante: nome, ícone e logo completa. Endereço, serviços, nomes e preços foram fornecidos pelo solicitante. Agendamentos direcionam ao WhatsApp da clínica; o atendimento da loja é identificado separadamente.

Layout verificado nas larguras de 360, 390, 768, 1024, 1280 e 1440 pixels, sem rolagem horizontal. Menu, especialidades, FAQ, privacidade e carregamento do mapa verificados no navegador.

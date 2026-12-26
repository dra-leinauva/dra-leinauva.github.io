# Site da Dra. Leinauva Tolentino

Site institucional estático (HTML, CSS e JS, sem build). Médica, saúde e bem-estar da mulher.

## Como rodar

```bash
python -m http.server 5173
```

Abra http://localhost:5173.

## Como preencher o contato

Edite o bloco `CONFIG` no começo de `script.js`. O que ficar vazio não aparece no site.

- `whatsapp`: com DDD, só números. Liga o botão do bloco "Conheça meu Instagram", o botão flutuante e o ícone do rodapé.
- `instagram`: `@usuario` ou link do perfil. Liga o botão do bloco de redes, o item "Redes" do menu e o ícone do rodapé.
- `endereco`: texto livre, aparece no fim do bloco de redes.

Com WhatsApp e Instagram vazios, o bloco de redes inteiro fica escondido.

## Fotos

As fotos ficam em `public/images/` (JPG, até 1500 px de largura, já leves):

- `consultorio.jpg`: retrato principal, na abertura.
- `poltrona.jpg`, `em-pe.jpg`, `estetoscopio.jpg`: carrossel do bloco "Quem sou" (em `index.html`, dentro de `.galeria-trilho`; se mudar a quantidade, ajuste o "/ 3" da contagem).
- `consulta-online.jpg`: círculo da seção de telemedicina.

Para trocar uma foto, substitua o arquivo mantendo o nome. O CRM entra em `CONFIG.crm` no `script.js` (ex.: `"CRM-MS 12345"`) e aparece na abertura, na assinatura e no rodapé.

## Pendências de conteúdo

- Confirmar com a doutora que a foto `consulta-online.jpg` é uma foto real dela (parece retocada ou gerada por IA).
- Registro: publicado como "Registro Médico 37272-MD", a pedido do cliente. Confirmar se é registro paraguaio (MSPyBS) ou CRM brasileiro, por causa da frase "telemedicina para todo o Brasil".
- Logo, se existir (hoje o nome aparece em tipografia).
- WhatsApp, Instagram e endereço do consultório.
- Cidade e registro profissional (CRM/UF): deixados de fora por decisão do cliente.
- Domínio próprio (recomendado: Registro.br, cerca de R$ 40 por ano).
- Aviso do rodapé ("não substitui consulta médica"): sugestão nossa, a doutora precisa aprovar.

## Telemedicina

O site divulga o atendimento por telemedicina com foco na saúde da mulher: selo e botão na abertura, seção própria (`#telemedicina`) e botões de contato. Os textos da seção foram escritos por nós a partir dos textos da doutora (escuta cuidadosa, avaliação individualizada, rotina corrida) e precisam da aprovação dela. Confirmado pelo cliente: atende todo o Brasil, só por telemedicina. Falta saber qual plataforma usa e como funciona o agendamento.

Atenção: a publicidade médica de telemedicina costuma exigir nome completo, CRM/UF e RQE (se houver) no material. Hoje o site está sem CRM por decisão do cliente; vale revisar isso com a doutora.

## Página do curso (Jornada da Libido Plena)

Fica em `libido-plena/` (endereço `/libido-plena/`). Os dados do site inteiro agora ficam em `config.js`.

Vendas abertas: R$ 99,90 (ou 12x de R$ 10,27), mesmo valor da Greenn. Para fechar as inscrições, mude `curso.vendasAbertas` para `false` em `config.js`. O preço aparece no HTML e no `config.js`: mude nos dois.

Pendências: aprovação da doutora nos textos (as frases do bloco "Você se reconhece" são nossas, baseadas nos sinais que ela listou); conferir o vídeo da Aula 4 na Greenn Club.

## Página do curso e variações

- Principal: `/libido-plena/` agora é a antiga V1 (verde, copy de autoridade médica, fonte própria, CSS/JS embutidos). A página anterior (vinho) está no histórico do git (commit "Publica o preço (R$ 99,90) e a nova capa do curso" e seguintes).
- `/libido-plena/v1/`: cópia idêntica da principal, mantida para os links que já foram passados. Se mudar preço ou texto, altere nos dois arquivos.
- `/libido-plena/v2/`: variação emocional (azul-noite e rosé, só fontes do sistema). Não está em uso e tem `noindex`.

Cada página é um único HTML com CSS e JS embutidos (menos pedidos = carrega mais rápido, que é o que sobe o connect rate). Imagens em `libido-plena/img/` (WebP leve), fonte em `libido-plena/fonts/`. O Pixel fica no topo e envia `ViewContent` (oferta na tela) e `InitiateCheckout` (clique no botão). Preço e checkout estão escritos direto no HTML. UTMs da URL são repassados ao checkout.

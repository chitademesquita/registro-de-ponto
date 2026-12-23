# registro-de-ponto

App pessoal de registro de ponto (PWA), instalável no Android e com uso sem internet.

**Os registros ficam só no celular. Nunca envie cópias de segurança nem planilhas para este repositório: ele é público.**

## Atualizar o app
1. Altere os arquivos.
2. Mude o número em `versao.js`. Sem isso, o celular continua na versão antiga.
3. Envie para a branch `main`. O GitHub Pages publica sozinho.

Não mude o nome do repositório, do usuário, nem do banco em `armazem.js`: os registros já gravados deixariam de aparecer.

## Arquivos
- `index.html`: telas e regras (escala, tolerância, período do dia 16 ao 15)
- `armazem.js`: banco de dados no celular
- `sw.js` e `versao.js`: uso sem internet e atualização
- `manifest.webmanifest`, `icones/`, `fontes/`: instalação e aparência (fonte Barlow, licença OFL)

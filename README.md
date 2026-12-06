# Emily-Site

Dez videoaulas de estatística e probabilidade, com reprodução na página.

## Hospedar na Vercel

Importe este repositório e mantenha a raiz do projeto como `.`. O arquivo
`vercel.json` já define o comando de build e a pasta de publicação (`dist`).

## Rodar localmente

```sh
node scripts/preparar-videos.mjs
python -m http.server 8000 --directory dist
```

Abra http://localhost:8000. Os quatro vídeos maiores estão divididos em partes
em `media/`. O build reúne e verifica esses arquivos antes da publicação.

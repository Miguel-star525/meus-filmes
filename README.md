# Minha lista de filmes

Aplicativo em React Native com Expo para organizar filmes já vistos e filmes que quero assistir. Foi feito como avaliação prática individual do curso de Programador Full Stack do SENAC (aulas 1 a 4).

Autor: Caio Miguel Martins Alves

## O que o app faz

A tela inicial mostra uma galeria horizontal com cinco pôsteres de destaque. Logo abaixo fica o formulário de cadastro, com título, gênero e um interruptor que indica se o filme já foi visto. Se o título ou o gênero estiver vazio ou só com espaços, o app mostra um aviso e não cadastra. Depois de salvar, os campos são limpos e o interruptor volta para desligado.

Os filmes cadastrados aparecem numa lista, com o total no topo. Quando não há nenhum, a lista mostra uma mensagem de lista vazia. Ao tocar num filme, abre uma janela com título, gênero e situação ("Já assisti" ou "Quero assistir"). O botão Fechar volta para a lista sem apagar nada.

Os dados ficam só na memória do app, então somem quando ele é fechado. Não há API nem banco de dados.

## Conceitos usados

- Componentes: `View`, `Text`, `Image`, `ScrollView`, `TextInput`, `Switch`, `FlatList`, `Modal` e `Pressable`
- Estado com `useState`
- Props, em dois componentes próprios: `Campo` (usado para título e gênero) e `Botao` (usado para cadastrar e para fechar os detalhes)
- Área segura com `react-native-safe-area-context`

## Estrutura

    App.js               tela principal, estados e lógica de cadastro
    components/Campo.js  campo de texto com rótulo
    components/Botao.js  botão reutilizável

## Como rodar

Precisa do Node.js e do app Expo Go no celular.

    npm install
    npx expo start

Leia o QR code com o Expo Go. O celular e o computador devem estar na mesma rede Wi-Fi.

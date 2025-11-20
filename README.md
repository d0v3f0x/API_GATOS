# Aplicativo de Galeria de Gatos com Favoritos

Este projeto é um aplicativo desenvolvido em React Native utilizando Expo. Ele apresenta uma galeria de imagens de gatos, permite favoritar itens, visualizar detalhes em um Modal, navegar com Drawer Navigation e Tabs, além de exibir uma Home estilizada.

## Funcionalidades

- Tela Home com apresentação e navegação principal.
- Navegação via Drawer (menu lateral).
- Galeria de imagens carregadas dinamicamente.
- Favoritar e remover favoritos utilizando AsyncStorage.
- Exibição de modal com detalhes da imagem selecionada.
- Navegação via Tabs com duas abas diferentes.
- Layout limpo, organizado e responsivo.

## Tecnologias Utilizadas

- React Native
- Expo
- React Navigation (Stack, Drawer e Bottom Tabs)
- AsyncStorage
- Components do React Native (FlatList, Modal, Image, Button)

## Estrutura de Pastas

src/
  components/
    CatModal.tsx
  context/
    FavoritesContext.tsx
  navigation/
    AppNavigator.tsx
  screens/
    HomeScreen.tsx
    SettingsScreen.tsx
    TabAScreen.tsx
    TabBScreen.tsx
  storage/
    storage.ts
App.tsx

## Como Executar

1. Instale as dependências:
npm install

2. Inicie o projeto:
npx expo start

3. Abra no aplicativo Expo Go ou no emulador.

## Requisitos Atendidos

O projeto contém no mínimo cinco telas diferentes e inclui obrigatoriamente:

- Tela Home (tela principal).
- Drawer Navigation (menu lateral).
- Modal (componente flutuante).
- Duas Tabs (navegação por abas).

## Observações

O aplicativo foi organizado com boas práticas, design limpo e código reutilizável. Novas telas podem ser adicionadas facilmente na pasta screens com configuração mínima na navegação.

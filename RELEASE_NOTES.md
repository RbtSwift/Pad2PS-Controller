## Português (Brasil)

- O aplicativo passa a se chamar **Pad2PS Controller** em todas as plataformas: título da janela no Desktop, nome do app no Android, manifesto PWA, metadados AppImage/.deb/.rpm/.exe e página inicial.
- O repositório oficial agora é `github.com/RbtSwift/Pad2PS-Controller`; todos os links de download, Obtainium, verificador de atualizações, Flatpak, Snap, AUR e repositório APT apontam para o novo endereço.
- O portal `pad2ps.com.br` exibe os logos oficiais do Pad2PS Launcher e do Pad2PS Connect nos cards da Home e nos cabeçalhos de `/launcher` e `/connect`, além do novo emblema do Controller.
- APK e AAB assinados com a keystore oficial do ecossistema (`CN=Pad2PS Admin`), com as credenciais lidas de `signing.properties` local (ignorado pelo Git) ou de variáveis de ambiente.
- Corrige o servidor de desenvolvimento, que encerrava ao monitorar as árvores de Flatpak e Gradle (`ELOOP`/`EIO`).
- Mantém intactos o `applicationId` `io.github.rbtswift.Pad2PS`, o `versionCode` sequencial e as preferências salvas dos usuários atuais.
- Atualiza o Desktop e o Android para a versão **1.0.7** (`versionCode 8`).

## English

- The application is now named **Pad2PS Controller** everywhere: Desktop window title, Android app name, PWA manifest, AppImage/.deb/.rpm/.exe metadata, and in-app header.
- The official repository is now `github.com/RbtSwift/Pad2PS-Controller`; download links, Obtainium, the in-app updater, Flatpak, Snap, AUR, and the APT repository all point to the new address.
- The `pad2ps.com.br` portal now shows the official Pad2PS Launcher and Pad2PS Connect logos on the home cards and on the `/launcher` and `/connect` headers, alongside the new Controller emblem.
- APK and AAB are signed with the shared ecosystem keystore (`CN=Pad2PS Admin`), with credentials read from a local git-ignored `signing.properties` or from environment variables.
- Fixes the development server, which crashed while watching the Flatpak and Gradle build trees (`ELOOP`/`EIO`).
- Keeps the `io.github.rbtswift.Pad2PS` application ID, the sequential `versionCode`, and existing users' saved preferences untouched.
- Updates Desktop and Android to version **1.0.7** (`versionCode 8`).

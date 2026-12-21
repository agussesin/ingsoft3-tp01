# Procedencia de las fuentes

Todas se descargaron el 2026-12-20 desde el repositorio oficial de cada familia, sin
modificarlas (no se recortaron ni se renombraron). Las tres se publican bajo la
SIL Open Font License 1.1; el texto de cada licencia se conserva junto a los archivos.
No se usan Google Fonts ni CDNs.

| Archivo | Familia y uso | Repositorio y ruta | Commit | Tamaño | SHA-256 |
|---|---|---|---|---|---|
| `Newsreader-opsz-wght.woff2` | Newsreader, variable (ejes `opsz` 6–72 y `wght` 200–800), romana | [productiontype/Newsreader](https://github.com/productiontype/Newsreader) · `fonts/variable/woff2/Newsreader[opsz,wght].woff2` | `cfcb4f7af0e52c25e8df2a2431814c8e5fe2e155` | 214 880 B | `1faa3380ac0e87e057b180e03fd94bd708a612afb67d2590677be4508909fae9` |
| `Newsreader16pt-Italic.woff2` | Newsreader 16pt, itálica 400 (solo el lema) | [productiontype/Newsreader](https://github.com/productiontype/Newsreader) · `fonts/static/woff2/Newsreader16pt-Italic.woff2` | `cfcb4f7af0e52c25e8df2a2431814c8e5fe2e155` | 50 012 B | `e6eef0c2a8f11fb000f6e89c0ea76bc2145614299b1ec13deeaf1728a2a7e469` |
| `InterVariable.woff2` | Inter 4.1, variable (`wght` 100–900) | [rsms/inter](https://github.com/rsms/inter) · tag `v4.1` · `docs/font-files/InterVariable.woff2` | `e3a3d4c57d5ecc01453a575621882a384c1995a3` | 352 240 B | `693b77d4f32ee9b8bfc995589b5fad5e99adf2832738661f5402f9978429a8e3` |
| `IBMPlexMono-Medium-Latin1.woff2` | IBM Plex Mono 2.5.0, 500, subconjunto oficial Latin1 (único peso usado) | [IBM/plex](https://github.com/IBM/plex) · tag `@ibm/plex-mono@2.5.0` · `packages/plex-mono/fonts/split/woff2/IBMPlexMono-Medium-Latin1.woff2` | `2f9ba1b25957d958db71a849e85d72e3ecfb845a` | 17 868 B | `41201b658a328b9d00368215c2f1102770f80b15952ab82631e4006255e6365d` |

## Licencias

| Archivo | Origen | Titular |
|---|---|---|
| `OFL-Newsreader.txt` | `OFL.txt` del mismo commit de productiontype/Newsreader | The Newsreader Project Authors (2020) |
| `OFL-Inter.txt` | `LICENSE.txt` del tag `v4.1` de rsms/inter | The Inter Project Authors (2016) |
| `OFL-IBMPlexMono.txt` | `packages/plex-mono/LICENSE.txt` del tag `@ibm/plex-mono@2.5.0` de IBM/plex | IBM Corp. (2017), con nombre reservado "Plex" |

IBM Plex declara "Plex" como Reserved Font Name: por eso se usan sus subconjuntos
oficiales tal como se publican, sin generar subconjuntos propios. El `unicode-range` de los
`@font-face` de Plex Mono copia el del CSS oficial del mismo paquete
(`IBMPlexMono-Regular.css`, sección "Subset: Latin1"; el del peso 500 es idéntico).

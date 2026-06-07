# Livrable 3 : Bypass Natif et Traçage

## 1. Traces d'appels natifs avec frida-trace
*Collez la commande utilisée et un extrait de log montrant les appels natifs consultés :*
```bash
$ frida-trace -U -i open -i access -i stat -i openat -i fopen -i readlink [package]
```
* Sortie de trace :
  ```text
  [Collez l'extrait d'output de frida-trace ici]
  ```

## 2. Validation du script de bypass natif
* Commande d'exécution combinée :
  ```bash
  frida -U -f [package] -l ../scripts/bypass_root_basic.js -l ../scripts/bypass_native.js --no-pause
  ```
* Logs console Frida (recherche de messages `[+] Blocked ...`) :
  ```text
  [Collez les messages [+] Blocked ici]
  ```

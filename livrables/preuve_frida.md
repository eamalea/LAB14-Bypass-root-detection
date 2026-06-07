# Livrable 2 : Déploiement et Démarrage Frida

## 1. Commande de lancement de frida-server
*Documentez la commande lancée pour démarrer le serveur Frida en tâche de fond sur l'appareil :*
```bash
# Exemple :
adb shell "nohup /data/local/tmp/frida-server -l 0.0.0.0 >/dev/null 2>&1 &"
```

## 2. Détection par frida-ps
*Exécutez `frida-ps -Uai` et listez au moins 3 applications :*
```bash
$ frida-ps -Uai
[Collez les lignes d'output ici]
```

## 3. Test simple hello.js
*Lancement du script hello.js et log obtenu :*
```bash
frida -U -f [package] -l ../scripts/hello.js --no-pause
```
* Logs console Frida :
  ```text
  [+] Script injecté: Java.perform OK
  ```

## 4. Validation du Bypass Java
* Commande d'injection :
  ```bash
  frida -U -f [package] -l ../scripts/bypass_root_basic.js --no-pause
  ```
* Logs console Frida :
  ```text
  [Collez les logs d'interception ici]
  ```
* Capture d'écran avant/après bypass (lien) :
  [Description & image]

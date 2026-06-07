# Lab 14 : Bypass de Détection de Root Android (Méthodologie Multi-Outils)

Ce dépôt contient le guide de TP, l'arborescence de rendu et les templates de scripts locaux pour réaliser le **Lab 14 - Bypass de Détection de Root Android** à l'aide de plusieurs méthodologies (**Frida**, **Objection**, **Medusa** et **Magisk**).

> [!CAUTION]
> **Avertissement Légal**
> Utilisez ces techniques uniquement sur des appareils/applications pour lesquels vous possédez une autorisation écrite (audit de sécurité, TP de cours, recherche de vulnérabilités). Patcher un système ou forcer des injections de code comporte des risques de sécurité et de stabilité pour l'appareil.

---

## 🎯 Objectifs Pédagogiques

* **Préparer** un environnement d'analyse dynamique avec Python, Frida, Objection et platform-tools (ADB).
* **Déployer** et configurer `frida-server` sur un terminal Android connecté.
* **Comprendre** le fonctionnement d'un script d'injection Frida et la structure de hooks Java basiques (Build.TAGS, File.exists, Runtime.exec, RootBeer).
* **Contourner** les contrôles de sécurité natifs (C/C++) à l'aide de hooks libc et du traçage dynamique avec `frida-trace`.
* **Exploiter** la surcouche **Objection** pour automatiser les bypass.
* **Comparer** les approches de bypass dynamiques (in-app) avec le masquage système permanent (**Magisk Zygisk / DenyList / Shamiko**).

---

## 📂 Structure du Workspace

```text
lab14-bypass-root-detection/
├── scripts/
│   ├── hello.js               # Script de test de connexion Frida initial
│   ├── bypass_root_basic.js   # Script de bypass Java (Build.TAGS, File.exists...)
│   ├── bypass_native.js       # Script de bypass natif libc (open, access, stat...)
│   └── anti_frida.js          # Script de masquage basique de Frida (env vars)
├── livrables/
│   ├── env_check.md           # Rendu 1 : Versions de l'hôte, ADB et appareil
│   ├── preuve_frida.md        # Rendu 2 : Déploiement frida-server, hello.js et logs bypass Java
│   ├── preuve_native.md       # Rendu 3 : logs frida-trace et hooks de blocage natifs
│   ├── preuve_objection.md    # Rendu 4 : Logs Objection et captures d'écran
│   └── preuve_magisk.md       # Rendu 5 (Optionnel) : Configuration Zygisk et masquage système
├── .gitignore
└── README.md                  # Ce guide
```

---

## 🚀 Guide Étape par Étape

### Étape 1 : Préparation de l'environnement
1. Installez Frida et les outils associés :
   ```bash
   pip install --upgrade frida frida-tools
   ```
2. Vérifiez la connexion ADB avec le périphérique (Option développeur + Débogage USB activés) :
   ```bash
   adb devices
   ```
   *L'appareil doit apparaître à l'état `device` et non `unauthorized`.*

### Étape 2 : Démarrage du frida-server
1. Récupérez l'architecture CPU de l'appareil cible :
   ```bash
   adb shell getprop ro.product.cpu.abi
   ```
2. Téléchargez le binaire `frida-server` adapté sur [Frida GitHub Releases](https://github.com/frida/frida/releases) (il doit posséder la même version que votre client local `frida --version`).
3. Décompressez-le, poussez-le et lancez-le en tâche de fond :
   ```bash
   adb push frida-server /data/local/tmp/
   adb shell chmod 755 /data/local/tmp/frida-server
   adb shell "nohup /data/local/tmp/frida-server -l 0.0.0.0 >/dev/null 2>&1 &"
   ```
4. Testez la visibilité : `frida-ps -Uai`.

### Étape 3 : Injection du script test hello.js
Lancez le script de test pour vérifier la communication :
```bash
frida -U -f <package_cible> -l scripts/hello.js --no-pause
```

### Étape 4 : Bypass Root via scripts Frida personnalisés
* **Bypass Java (Chaines Build.TAGS, File.exists, Runtime.exec)** :
  ```bash
  frida -U -f <package_cible> -l scripts/bypass_root_basic.js --no-pause
  ```
* **Bypass Natif (open, access, stat via Libc)** :
  Utilisez d'abord `frida-trace` pour identifier les appels :
  ```bash
  frida-trace -U -i open -i access -i stat -i openat <package_cible>
  ```
  Injectez ensuite les deux scripts en parallèle :
  ```bash
  frida -U -f <package_cible> -l scripts/bypass_root_basic.js -l scripts/bypass_native.js --no-pause
  ```

### Étape 5 : Bypass avec Objection (Runtime Exploration)
1. Installez Objection :
   ```bash
   pip install --upgrade objection
   # Ou via pipx : pipx install objection
   ```
2. Démarrer l'application et désactiver la détection de root automatique au chargement :
   ```bash
   objection -g <package_cible> explore --startup-command "android root disable"
   ```

### Étape 6 : Méthode alternative avec Medusa
Si vous disposez de l'outil Medusa, chargez le module équivalent :
```bash
python medusa.py --usb --spawn <package_cible> --module root-bypass
```

### Étape 7 : Masquage Système avec Magisk (Zygisk / DenyList)
À utiliser si l'application détecte le root au niveau des services profonds (SafetyNet / Play Integrity) ou bloque les injections Frida directes :
1. Activez **Zygisk** dans les paramètres de Magisk.
2. Ajoutez votre application cible à la **DenyList**.
3. Utilisez des modules complémentaires comme **Shamiko** ou **Play Integrity Fix** pour parfaire l'invisibilité.

---

## 🛠️ Dépannage (Troubleshooting)

* **"Command not found" pour Frida ou Objection** : Assurez-vous que le dossier de scripts Python (ex : `%USERPROFILE%\AppData\Roaming\Python\Python311\Scripts` sous Windows) est bien configuré dans votre variable d'environnement `PATH`.
* **Crash de l'application à l'injection** : Attachez le script après le démarrage stable de l'application (`-n` avec Frida au lieu de `-f`, ou sans `--startup-command` dans Objection).
* **Détection persistante** : Tracez les chemins d'accès natifs à l'aide de `frida-trace` et complétez la liste `SUS` dans `bypass_native.js` pour inclure les fichiers consultés.

---

## 🏆 Rendu des Exercices

Pour valider le TP, complétez les fiches du dossier `/livrables/` :
1. **[`livrables/env_check.md`](./livrables/env_check.md)** : Configuration et ADB (20 pts)
2. **[`livrables/preuve_frida.md`](./livrables/preuve_frida.md)** : frida-ps, test hello et logs bypass Java (20 pts)
3. **[`livrables/preuve_native.md`](./livrables/preuve_native.md)** : frida-trace et logs de bypass libc (20 pts)
4. **[`livrables/preuve_objection.md`](./livrables/preuve_objection.md)** : Logs de la console Objection et validation (40 pts)
5. **[`livrables/preuve_magisk.md`](./livrables/preuve_magisk.md)** : (Bonus/Optionnel) Configuration système de masquage

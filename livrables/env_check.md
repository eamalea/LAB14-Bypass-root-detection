# Livrable 1 : Configuration de l'environnement

## 1. PC Hôte & Python
* Indiquez votre OS (ex : Windows 11 PowerShell, macOS Ventura zsh) :
  - **OS** : [Votre OS]
* Version de Python et pip :
  - **Python** : [Sortie de python --version]
  - **Pip** : [Sortie de pip --version]
* Version de Frida locale :
  - **Frida** : [Sortie de frida --version]

## 2. ADB & Périphérique Android
* Résultat de la détection de l'appareil par adb :
  ```bash
  $ adb devices
  List of devices attached
  [Collez la sortie de adb devices ici]
  ```
* Modèle et Version Android de l'appareil :
  - **Modèle** : [ex : Pixel 4a]
  - **Android version / API** : [ex : Android 10 (API 29)]
  - **Architecture CPU** : [Sortie de adb shell getprop ro.product.cpu.abi]

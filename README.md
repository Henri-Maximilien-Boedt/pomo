# 🍅 Pomodoro

Minuteur Pomodoro natif Windows, design néomorphique « machine analogique », avec platine vinyle
branchée sur la musique du système (Spotify & co).

## Structure

```
Pomodoro/
├─ app.py          # Backend Python : fenêtre native (pywebview/WebView2) + pont média Windows (winsdk)
├─ Pomodoro.bat    # Lanceur sans console (pyw)
├─ icon.ico        # Icône de l'app
└─ web/            # Toute l'interface
   ├─ index.html   # Structure (cartes, réglages, éditeur de thème)
   ├─ style.css    # Styles : thèmes, néomorphisme, animations
   └─ app.js       # Logique : minuteur, thèmes, médias, session
```

## Lancer

Double-clic sur le raccourci **Pomodoro** du Bureau (ou `Pomodoro.bat`).

Dépendances (une fois) : `py -m pip install pywebview winsdk pillow soundcard numpy pycaw comtypes`
*(soundcard+numpy = spectre/enceintes réactifs · pycaw = bouton volume système ; l'app tourne sans, sans ces fonctions)*

## Raccourcis

| Touche | Action |
|---|---|
| `Espace` | Démarrer / pause |
| `R` | Réinitialiser |
| `S` | Passer à la phase suivante |
| `↑` / `↓` | ± 1 minute |
| `Z` | Mode zen (timer seul) |
| `M` | Mode lecteur (musique seule) |
| `F` | Plein écran |
| `Échap` | Quitter zen / plein écran / panneaux |

## Fonctions clés

- Réveil à volets animé, vinyle qui tourne avec la vraie pochette, contrôles média système
- 10 thèmes + thème **Pochette** (palette extraite de la cover, transitions fondues)
- Éditeur de thèmes perso : couleurs, image de fond, frosting, masque (export/import JSON)
- Objectif du jour, historique 7 jours, presets 25/5 · 50/10 · 90/20
- Mode strict, tic-tac, enchaînement auto, PC éveillé, toujours au 1er plan, translucide
- Session restaurée à la réouverture (phase + temps restant, < 12 h)

Réglages/thèmes stockés dans le `localStorage` de WebView2.

# ADR-0005: Deploy con las acciones oficiales de Pages

- Estado: aceptado (2026-12-04)
- Contexto: el workflow hacía `git push --force` a `gh-pages` con credenciales persistidas.
- Decisión: `upload-pages-artifact` + `deploy-pages`, permisos mínimos y acciones fijadas por SHA.
- Consecuencias: requiere Settings → Pages → Source = "GitHub Actions". Las SHA se actualizan a mano.

---
name: phase-tracker
description: Registra avance del plan por fases (checklist, bitácora, barra de progreso). Usar al empezar, completar o bloquear una tarea de docs/plan, o al cerrar una fase.
---

# Seguimiento de fases

1. Abre `docs/plan/phases/F<n>-*.md`.
2. Al terminar cada tarea (no al final de la fase), cambia `[ ]` por `[x]`. Si no se puede completar, usa `[!]` y escribe el motivo en la bitácora.
3. Añade una fila a **Bitácora**: fecha, acción, resultado real del comando y commit.
4. Regenera con `pnpm plan:status` (el hook `PostToolUse` también lo hace al editar con Edit/Write).
5. Cierra una fase solo si se cumple su **Criterio de salida**; ejecuta `pnpm check` y anota la salida.

No edites `docs/plan/PROGRESS.md` a mano ni marques como hecho algo no verificado.

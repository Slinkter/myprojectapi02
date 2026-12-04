# Especificación de requisitos (SRS)

## Requisitos funcionales

| ID | Requisito | Pruebas |
| --- | --- | --- |
| RF-01 | Buscar por ID numérico entre 1 y 10, avisando si está fuera de rango | `SearchForm`, `loadProfile` |
| RF-02 | Buscar por nombre de usuario sin distinguir mayúsculas ni acentos | `user`, `loadProfile` |
| RF-03 | Cargar el usuario 1 al entrar y mostrar el error si falla | `UserSearchPage` |
| RF-04 | Mostrar perfil y publicaciones; el perfil se muestra aunque estas fallen | `loadProfile` |
| RF-05 | Estados de carga, éxito, no encontrado y error con reintento | `createAsyncResource`, `UserSearchPage` |
| RF-06 | Tema claro/oscuro que sigue al sistema hasta que la persona elige | `useTheme` |
| RF-07 | La búsqueda solo se lanza al enviar el formulario (botón o Enter) | `SearchForm` |

RF-07 sustituye al antiguo "prefetch al pasar el cursor", que se eliminó.

## Requisitos no funcionales
Ver los atributos de calidad del [ARD](ARD.md).

## Historias y criterios de aceptación

```gherkin
Escenario: Búsqueda por nombre de usuario
  Dado que estoy en el buscador
  Cuando escribo "bret" y pulso Enter
  Entonces veo el perfil de "Leanne Graham" y sus publicaciones

Escenario: Usuario inexistente
  Cuando busco "nadie"
  Entonces veo "Usuario no encontrado" con el término buscado

Escenario: Sin conexión
  Dado que la API no responde
  Cuando se carga la página
  Entonces veo el error y un botón "Reintentar"
```

# Changelog

All notable changes are listed here. The app also shows its build date and time (Madrid time) under the
title and in *Projects & team → Tool version*.
Los cambios relevantes se recogen aquí. La herramienta muestra además su fecha y hora de publicación
(hora de Madrid) bajo el título y en *Proyectos y equipo → Versión de la herramienta*.

## [Unreleased]

## [1.6.1] — 2026-12-14

- Gantt: the chart now fills the window down to its bottom edge, so on laptop screens its last rows and scroll
  bars are no longer cut off · Gantt: el diagrama ocupa la ventana hasta el borde inferior, y en pantallas de
  portátil ya no se cortan las últimas filas ni las barras de desplazamiento.

## [1.6.0] — 2026-12-10

- Diary: lines of a day can be reordered by dragging their ⋮⋮ grip · Diario: las líneas de un día se reordenan
  arrastrándolas por su asa ⋮⋮.

## [1.5.0] — 2026-12-09

- Tasks list: private tasks and projects show the 🔒 padlock, as in the Gantt · Lista de tareas: las tareas y
  los proyectos privados llevan el candado 🔒, como en el Gantt.
- Tasks list: the «Salud / índice» column is now «Seguimiento», and the «Por estado de salud» sort is «Por
  estado» · Lista de tareas: la columna «Salud / índice» pasa a llamarse «Seguimiento», y el orden «Por estado de
  salud», «Por estado».
- Importing meetings: several `.ics`/`.eml` files at once, adding up in one list · Importar reuniones: varios
  archivos `.ics`/`.eml` a la vez, que se suman en una sola lista.
- Tasks: raising the progress above 0 sets a to-do task to «In progress» · Tareas: subir el avance por encima
  de 0 pasa una tarea pendiente a «En curso».

## [1.4.0] — 2026-11-21

- **Single user manual** (`docs/manual.es.md`, `docs/manual.en.md`, and the same text as HTML, also attached
  to each release), replacing the guide, the setup notes and the handovers document · **Manual de usuario
  único**, que sustituye a la guía, a las notas de instalación y al documento de traspasos.
- Gantt: several meetings on the same day show as one marker with their number and a list · Gantt: varias
  reuniones el mismo día se muestran en un solo rombo con su número y una lista.
- Forecast: collaborators keep helping until the task finishes, not only until its planned end · Previsión:
  los colaboradores ayudan hasta que la tarea termina, no solo hasta su fin planificado.
- **Creator record**: «About» dialog, footer, licence holder (© 2026 Liang), document properties and a
  signature in the Excel and image exports · **Registro del creador**: ventana «Acerca de», pie de página,
  titular de la licencia (© 2026 Liang), propiedades de los documentos y firma en el Excel y la imagen.

## [1.3.0] — 2026-11-17

- New document with the workload and forecast formulas · Documento nuevo con las fórmulas de la carga y
  de la fecha prevista (`docs/carga-y-prevision.es.md`, `docs/workload-and-forecast.en.md`).
- **Task collaborators** with their own dedication: counted in their load, the overload warning and the
  forecast · **Colaboradores en las tareas** con su propia dedicación: cuentan en su carga, en el aviso de
  sobrecarga y en la previsión.
- Actual start and end dates can be left blank, also in a finished task; in the Gantt, a finished task
  without an actual end is drawn up to its planned end · Las fechas reales de inicio y fin se pueden dejar
  en blanco, también en una tarea terminada; en el Gantt, una tarea terminada sin fin real se dibuja hasta
  su fin planificado.
- Clearer hint when selecting several meetings (type just one word of the title) · Indicación más clara al
  seleccionar varias reuniones (escribir solo una palabra del título).

## [1.2.0] — 2026-11-17

- **Private meetings**: details only for attendees and creator; others see a 🔒 busy slot · **Reuniones
  privadas**: detalles solo para asistentes y creador; el resto ve un hueco ocupado 🔒.
- **Recovery code** for the PM password and for each diary password, to set a new password without
  losing data · **Código de recuperación** de la contraseña de PM y de cada diario, para poner una
  contraseña nueva sin perder datos.
- **Assignment alerts**: the bell tells each person which tasks the PM has assigned, reassigned or
  taken away from them (14 days) · **Avisos de asignación**: la campana avisa a cada persona de las
  tareas que el PM le ha asignado, reasignado o retirado (14 días).
- **Export to Excel**: the Gantt as a workbook (chart sheet with owners + task table), built in the
  browser · **Exportar a Excel**: el Gantt como libro (hoja del diagrama con responsables + tabla de
  tareas), generado en el navegador.
- The quality rating of a task can be removed · La puntuación de calidad de una tarea se puede quitar.
- Meetings: delete several at once; hide a whole recurring Thunderbird series (and show it again);
  counter when filtering by attendee · Reuniones: eliminar varias a la vez; ocultar una serie periódica
  de Thunderbird completa (y volver a mostrarla); contador al filtrar por asistente.

## [1.1.0] — 2026-11-13

- **Work diary**: private, encrypted per person (the PM uses the PM password, members their own diary
  password); day suggestions from meetings and tasks, pending items, search, Word/text import and
  download · **Diario de trabajo**: privado y cifrado por persona; sugerencias del día, pendientes,
  buscador, importación y descarga en Word o texto.
- **Planning is PM-only**: members report status, progress, hours remaining and actual dates on their
  tasks, but no longer create tasks or change the plan · **Solo el PM planifica**: los miembros informan
  del estado, avance, horas pendientes y fechas reales, pero no crean tareas ni cambian el plan.
- **Basic Markdown** (bold, italic, lists, links) in the diary, meeting notes and task descriptions ·
  **Markdown básico** (negrita, cursiva, listas, enlaces) en el diario, las notas de reunión y la
  descripción de las tareas.
- **Leave date** for members: no new work, load or meetings after it, history kept, open tasks listed ·
  **Fecha de baja** de un miembro: sin trabajo nuevo, carga ni reuniones después; se conserva su histórico
  y se listan sus tareas abiertas.
- **Task handover**: the part done stays with its owner and a linked continuation goes to someone else ·
  **Traspaso de tareas**: lo hecho queda con su responsable y la continuación, enlazada, pasa a otra
  persona.
- **Team lead**: change the PM password and hand over the PM role (evaluations re-encrypted; the outgoing
  PM's private projects are not handed over) · **Dirección del equipo**: cambiar la contraseña de PM y
  traspasar el cargo (se vuelven a cifrar las evaluaciones; los proyectos privados del PM saliente no se
  traspasan).

## [1.0.1] — 2026-11-13

- Meetings: an **end time** replaces the duration in minutes; changing the start time keeps the length;
  lists and the Calendar show the time range · Reuniones: la **hora de fin** sustituye a la duración en
  minutos; al cambiar la hora de inicio se mantiene la duración; las listas y el Calendario muestran el
  horario.
- Absences **by hours** (one day, from/to a time) besides whole days; the hours are taken off that day's
  working time and the team sees the time range · Ausencias **por horas** (un día, desde/hasta una hora)
  además de por días completos; las horas se descuentan de la jornada y el equipo ve el horario.
- Fixed three texts shown in Spanish in the English interface · Corregidos tres textos que salían en
  español con la interfaz en inglés.

## [1.0.0] — 2026-11-09

First public release · Primera versión pública.

- Annual Gantt with daily detail, by project or by person, Quarter/Month zoom, dependencies, actual dates
  and forecast end · Gantt anual con detalle diario, por proyecto o por persona, escalas Trimestre/Mes,
  dependencias, fechas reales y fin previsto.
- Day-by-day forecast with each person's calendar, meetings, absences, priorities and dedication ·
  Previsión día a día con el calendario de cada persona, reuniones, ausencias, prioridades y dedicación.
- Team calendar and personal calendars with daily load · Calendario del equipo y calendarios personales con
  carga diaria.
- Per-person working days and hours (e.g. interns), extra working days · Días y horas de trabajo por
  persona (por ejemplo, becarios) y jornadas extra.
- Meetings: recurring, whole team or project participants, bulk editing, `.ics`/`.eml` import, Thunderbird
  invitations, `.ics` calendars · Reuniones periódicas, para todo el equipo o los participantes, edición
  múltiple, importación `.ics`/`.eml`, convocatorias de Thunderbird y calendarios `.ics`.
- Absences; national, regional and local holidays by office; BOCM importer (Community of Madrid) ·
  Ausencias; festivos nacionales, autonómicos y locales por centro; importador del BOCM.
- Pause, cancel and resume tasks and projects, with history · Pausar, cancelar y reanudar tareas y
  proyectos, con historial.
- Date alerts (🔔) · Avisos de fechas (🔔).
- Performance page and encrypted quality evaluations (PM only) · Página de cumplimiento y evaluaciones de
  calidad cifradas (solo PM).
- Encrypted private projects for the PM · Proyectos privados cifrados del PM.
- Export the Gantt as an image for Word · Exportar el Gantt como imagen para Word.
- Spanish and English interface · Interfaz en español e inglés.
- Online demo with the fictitious company Astrorel · Demo en línea con la empresa ficticia Astrorel.

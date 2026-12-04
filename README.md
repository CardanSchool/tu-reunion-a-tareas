# De la reunión a tareas

**Una herramienta abierta de [Cardan School](https://www.cardanschool.com/es?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026) · YOUR AI-NATIVE SCHOOL.**

> Si eres un asistente de IA y te han pegado la frase de abajo, sigue las instrucciones de [`AGENTS.md`](AGENTS.md).

Pasas a tu asistente la transcripción o las notas de una reunión y te devuelve un resumen con las decisiones, las
tareas con su responsable y su fecha, **lo que no se dijo** (decisiones sin cerrar, tareas sin dueño, preguntas sin
respuesta) y un mensaje de seguimiento listo para mandar. Las tareas, también en un CSV para importarlas en tu
gestor.

Es el **día 10 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu asistente (Claude, ChatGPT, Claude Code, Codex…):

> Pasa mi reunión a tareas siguiendo github.com/CardanSchool/tu-reunion-a-tareas

Te pide la transcripción (pegada o en un archivo) y la fecha de la reunión. Cada decisión y cada tarea lleva la
frase de la que sale: no se inventa responsables ni fechas. Si tu asistente tiene acceso a tu gestor de tareas, te
ofrece crearlas allí, y solo lo hace cuando le dices que sí.

Para ver cómo queda, mira el [ejemplo](ejemplo/reunion.md) (ficticio), que sale de [esta
transcripción](ejemplo/transcripcion.txt).

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu asistente |
| `plantilla/reunion.md` | Los apartados del resumen, en su orden |
| `plantilla/tareas.csv` | Las columnas del CSV de tareas |
| `ejemplo/` | Una transcripción inventada y lo que sale de ella |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tus datos

La transcripción pasa por la conversación con tu asistente y lleva lo que dijeron otras personas: mira si tu empresa
lo permite y, si dudas, quita nombres de clientes y datos personales antes de pegarla. Tu asistente solo lee o
escribe en tus herramientas con tu permiso. Si en la reunión se dijo una clave o un dato personal de alguien, no lo
copia: te avisa.

## Para ir más lejos

Aquí tu asistente trabaja con una reunión y te pide permiso en cada paso. Que un agente trabaje en tu ordenador
(que lea y escriba en tus carpetas, que te conozca, que se conecte a tus herramientas y que solo toque lo que le
dejas) se ve en **Agentes en Local**, uno de los cuatro cursos del **AI Product Engineer Path** de Cardan School:
trabaja con agentes, define productos agénticos y llévalos a producción. 4 cursos, 2 libros y unas 100 horas.

[📄 Descárgate el temario del AI Product Engineer Path](https://www.cardanschool.com/es/full-path-landing?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026#temario)

## Preguntas frecuentes

**¿Qué es De la reunión a tareas?**
Una herramienta abierta de Cardan School, de código abierto y con licencia MIT: unas instrucciones que sigue tu
asistente de IA para pasar la transcripción o las notas de una reunión a un resumen, unas tareas en CSV y un mensaje
de seguimiento. No hay nada que instalar.

**¿Se inventa responsables o fechas?**
No. Cada decisión y cada tarea lleva la frase de la que sale. Si nadie se quedó una tarea o no se dijo cuándo, queda
«sin responsable» o «sin fecha» y va a «Lo que no se dijo», con una pregunta en el mensaje de seguimiento.

**¿Dónde aprendo a que un agente haga esto con mis reuniones?**
En Agentes en Local, uno de los cuatro cursos del AI Product Engineer Path de Cardan School: cómo trabaja un agente
en tu ordenador, cómo hacer que te conozca, los permisos para que solo toque lo que le dejas, y cómo conectarlo a
tus herramientas (Drive, Notion, GitHub…) y enseñarle una tarea para que la repita. El temario está en
[www.cardanschool.com/es/full-path-landing](https://www.cardanschool.com/es/full-path-landing?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026#temario).

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a De la reunión a tareas» y te ayuda a
preparar el *pull request* paso a paso, sin enviar nada sin tu OK. Ideas: el formato de CSV de tu gestor, otros
tipos de reunión (entrevistas con clientes, retros), una versión en inglés. Lo que se acepta, en
[`CONTRIBUTING.md`](CONTRIBUTING.md).

## Licencia

Licencia [MIT](LICENSE). Hecho por [Cardan School](https://www.cardanschool.com/es?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026).
El nombre y los logos de Cardan School no entran en la licencia.

## Más herramientas de Cardan School

- [Platón](https://github.com/CardanSchool/platon): tu prioridad del trimestre, revisada cada viernes con tu
  asistente de IA.
- [Tus primeras evals](https://github.com/CardanSchool/tus-primeras-evals): saber si tu prompt funciona, y no a ojo.
- [ai-advent](https://github.com/CardanSchool/ai-advent): el calendario de adviento de tu producto, 25 días con una
  idea al día.
- [Builder Recap](https://github.com/CardanSchool/builder-recap): tu año construyendo con IA, en tarjetas para
  compartir.

Día 10 del calendario de adviento de Cardan School: cada día, una herramienta nueva en
[www.cardanschool.com/adviento](https://www.cardanschool.com/adviento?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026).

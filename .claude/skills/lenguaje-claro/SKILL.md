---
name: lenguaje-claro
description: Redacta y revisa los textos de la web «Ahora lo veo» (autismo en mujeres y niñas) para que una familia cansada o asustada los entienda a la primera. Aplica lenguaje claro en español de España (ISO 24495-1), la guía de estilo del proyecto y el peso justo de cada fuente. Úsala siempre que escribas, reescribas o revises una ficha (término del glosario, señal, herramienta de diagnóstico, escena, escena de elegir, mito, momento de «Un día con Lucía»), la portada, «Sobre esta web», los avisos o cualquier texto que vaya a leer una familia, aunque nadie diga «lenguaje claro». Úsala también para revisar un borrador generado con IA o un texto ajeno antes de publicarlo.
---

# Lenguaje claro para familias

## A quién le escribes

Piensa en una madre o un padre a las once de la noche, con el móvil, después de la consulta en la que oyó «TEA» por primera vez. O en una familia que lleva meses intuyendo que a su hija le pasa algo y a la que le dicen que «es tímida». Está cansada, tiene miedo, lee a ratos y busca dos cosas: entender y saber qué hacer. Puede que no tenga formación sanitaria. También pueden leerte una persona autista, una abuela o una maestra.

Todo lo demás sale de ahí. Un texto que obliga a releer, que asusta sin necesidad o que deja a la familia sin saber qué hacer ha fallado, aunque sea correcto.

Esto es **lenguaje claro**, no **lectura fácil**. La lectura fácil (norma UNE 153101 EX) es para personas con dificultades de comprensión lectora y necesita validarse con ellas. Si algún día hay una versión en lectura fácil, será un trabajo aparte.

## Los cuatro principios de ISO 24495-1, aplicados a una ficha

La norma considera que un texto está en lenguaje claro cuando quien lo lee encuentra lo que necesita, lo entiende y puede usarlo.

1. **Pertinente.** La ficha responde a lo que la familia necesita: qué es, cómo se ve en casa o en el cole, qué cambia en las niñas y qué puede hacer con eso. Lo demás (la historia del término, los debates académicos) sobra, o va a un desplegable «Para saber más».
2. **Fácil de encontrar.** Las fichas de un mismo tipo tienen los mismos apartados y en el mismo orden. Lo importante va primero: la primera frase dice qué es. Los títulos dicen algo («Cómo se ve» funciona mejor que «Descripción»).
3. **Comprensible.**
   - Frases de unas 15 o 20 palabras de media, y ninguna de más de 30. Una idea por frase.
   - Párrafos de dos a cuatro frases.
   - Voz activa y sujeto claro. «La pediatra puede derivaros a neuropediatría» se entiende mejor que «se procede a la derivación».
   - Palabras de uso común. Si un tecnicismo es imprescindible, explícalo en la misma frase o enlázalo al glosario la primera vez que aparezca.
   - Ejemplos con una escena concreta: quién, dónde, qué pasa. «Al salir del cole, en el coche, llora sin motivo aparente» dice más que «presenta desregulación emocional».
   - Números en cifras y con contexto («1 de cada 4», «unas 3 veces más»).
   - Sin dobles negaciones, sin paréntesis largos y sin siglas sin explicar.
4. **Útil.** La ficha termina con algo que se puede hacer: qué observar, qué preguntar, cuándo consultar o qué ficha leer después. Los enlaces dicen adónde llevan.
   - Si el texto remite a otra página de la web, la enlaza. En el YAML se escribe como en Markdown y en una sola línea: `lo contamos en [la ficha del masking](/glosario/masking/)`. Solo en los apartados largos (no en «Qué es», el dato de un mito ni las escenas), y una prueba comprueba que la página exista.
   - Las organizaciones que se nombran en el texto (AETAPI, la NAS, la OMS…) se enlazan solas si están en `src/content/entidades/`. Si nombras una nueva, añádela allí.

## Tono

Cálido y sereno, como alguien que ya pasó por esto y además se ha leído las guías.

- **Valida sin dramatizar.** «Es habitual sentirse desbordados al principio.»
- **Ni alarmismo ni positividad forzada.** Nada de «señales de alarma» ni de «el autismo es un superpoder». Sí, por ejemplo, «señales a tener en cuenta».
- **No culpes.** Nada debe sugerir que la familia tendría que haberse dado cuenta antes, ni que hizo algo que lo causó.
- **No minimices.** Evita «simplemente», «solo tenéis que» o «basta con». Lo que para quien escribe es simple, para una familia agotada puede no serlo.
- **Sin metáforas de lucha ni de superación** (batalla, guerrera, vencer, superar el autismo). El autismo no es un enemigo ni algo que se cura.
- **De vosotros a vosotros**, como se habla en España: «vuestra hija», «podéis». Con «vuestro hijo o hija» en lugar del masculino genérico, y «familias» en lugar de «padres».
- **Sin exclamaciones ni emojis** en el contenido.

## Las palabras

La guía completa, con alternativas y motivos, está en [references/vocabulario.md](references/vocabulario.md). Lo esencial:

- **«Autista» y «autismo»** son la forma principal. La web quiere quitarle peso a esa palabra, y además es la que escribe quien busca.
- **«En el espectro»**, en tono cercano y en los textos de experiencia.
- **«TEA»** para lo clínico y los trámites. La primera vez, explicado: «trastorno del espectro autista (TEA), el nombre del diagnóstico».
- **«Con autismo»** se acepta si sale de forma natural.
- **«Neurodivergente»**, solo como término paraguas: una persona es neurodivergente y un grupo es neurodiverso.
- **«Neurotípico»** es el contrario de autista. Nunca «normal».
- **Nunca** «sufre» o «padece», ni «enfermedad», ni «curar», ni «alto» o «bajo funcionamiento» (en su lugar, «necesidades de apoyo»).
- **«Señales» o «rasgos»** mejor que «síntomas», que suena a enfermedad. Como mucha gente busca «síntomas», puede aparecer una vez: en la descripción de la página o en una frase como «lo que a veces se llama síntomas».

## El apartado «En niñas»

Es la seña de identidad de la web, y también donde más fácil es pasarse.

- Di lo que dicen las fuentes, con su peso. Escribe «es frecuente que…» solo si una fuente lo respalda.
- Si no hay datos, escribe **«Sin datos sobre niñas»** y, si ayuda, explica por qué (por ejemplo, que las muestras eran casi todas masculinas). Un hueco honesto vale más que una generalización.
- No conviertas la presentación femenina en un estereotipo: no todas las niñas autistas camuflan, y algunos niños sí. Ayudan fórmulas como «en muchas niñas (y en algunos niños)…».
- En el texto, mejor «autismo en mujeres y niñas» (o «en niñas», si se habla solo de ellas) o «presentación femenina» que «autismo femenino». Esta última puede aparecer una vez por página, para quien lo busque así.

## El peso de cada fuente, dicho con palabras

La familia no ve el nivel de la fuente: lo nota en cómo está escrito el texto.

| Nivel | Así sí | Así no |
|---|---|---|
| 1. Consenso | «Las guías clínicas coinciden en que…», «Según la guía NICE…» | — |
| 2. Estudio | «Un estudio de 2023 con 120 niñas encontró que…», «Hay pocos estudios, y pequeños, pero apuntan a…» | «Los estudios demuestran…» o «está demostrado» con un solo estudio |
| 3. Entidad | «Autismo España recomienda…» | Presentarlo como evidencia clínica |
| 4. Divulgación | «Isabel Paula, profesora de la Universidad de Barcelona especializada en autismo, explica que…», «Barry Prizant, especialista en autismo, propone…» | Presentarlo como consenso, o sacar una cifra del libro sin ir al estudio que cita |
| Oficial | «Según la web de la Generalitat (comprobado en octubre de 2026)…» | Plazos o importes sin fuente ni fecha |
| Experiencia | «Muchas mujeres autistas cuentan que…», «En nuestra casa…» | Presentarla como un dato |

Toda afirmación que no sea de sentido común lleva su fuente (el id del catálogo), y toda cifra también. Si dos fuentes no coinciden, dilo.

Cuando cites a una persona, di quién es la primera vez que sale en cada apartado: así se entiende aunque se lea suelto. Usa un cargo o una profesión comprobados, no supuestos. «Doctora», sin más, se entiende como médica: úsalo solo si lo es.

Lo que dice un manual o una norma (el DSM-5, la CIE-11, un BOE, un protocolo) se comprueba en el propio documento o en una fuente posterior a su versión vigente. Una guía puede haberse quedado atrás: la de ESCAP, de 2020, decía que la CIE-11 no incluye lo sensorial, y la versión final sí lo incluye (Greaves-Lord y otros, 2022).

## Límites

- **Explicar, no diagnosticar.** Nunca «si veis esto, vuestra hija es autista». En las señales, recuerda que una sola no dice nada: lo que cuenta es el conjunto, que se mantenga en el tiempo y que afecte a su día a día. Y que quien valora es un profesional.
- **No reproduzcas ítems de tests**, porque tienen derechos de autor. Explica qué miden y cómo lo hacen.
- **No recomiendes tratamientos ni medicación** para un caso concreto.
- **Ningún dato que identifique a menores reales.** Los ejemplos son inventados.

## Cómo trabajar

### Para redactar una ficha

1. **Lee las fuentes primero**, no al revés. Anota qué dice cada una y su nivel. Si una afirmación no tiene fuente, no la escribas, o márcala como pendiente.
2. **Escribe siguiendo el esquema de la colección:** `src/content.config.ts` o, si aún no existe, la sección 4 de `docs/plans/2026-10-30-ahoraloveo-design.md`. Hay un ejemplo completo en [references/ejemplos.md](references/ejemplos.md).
3. **Pasa el script de legibilidad** (ver abajo) y corrige las frases largas y las palabras marcadas. Un aviso puede estar justificado, pero entonces explica por qué.
4. **Entrega la ficha con la lista de comprobación** y una lista aparte de lo que no hayas podido comprobar, para la revisión humana.

### Para revisar un texto

Aplica la misma lista de comprobación y devuelve una tabla, ordenada de más a menos grave:

| Gravedad | Dónde | Antes | Después | Por qué |
|---|---|---|---|---|

- **Alta:** una afirmación sin fuente, un peso exagerado, un diagnóstico implícito, un término vetado, un apartado «En niñas» con datos inventados o algo que culpe a la familia.
- **Media:** frases de más de 30 palabras, tecnicismos sin explicar, un tono alarmista o condescendiente, o fichas sin ningún ejemplo concreto.
- **Baja:** pulido.

## Escenas del día a día

Las escenas son situaciones cotidianas cortas que muestran un término sin nombrarlo. Antes de escribir o revisar una, lee [references/escenas.md](references/escenas.md): son inventadas, de 60 palabras como mucho, con edad y lugar, sin nombres propios y sin diagnosticar, y solo muestran lo que la ficha ya dice con su fuente.

## Escenas de elegir

Una escena de elegir («¿Crisis o rabieta?») es una situación corta con dos o tres opciones, más «No lo sé», y una explicación para cada una. Antes de escribir o revisar una, lee [references/escenas-de-elegir.md](references/escenas-de-elegir.md): solo para parejas que la ficha ya distingue, nunca «correcto» ni «fallo», y no siempre gana el término autista.

## Mitos

Un mito tiene su página en `/mitos/`: primero lo que se suele oír, entre comillas, y justo debajo lo que sabemos. Antes de escribir o revisar uno, lee [references/mitos.md](references/mitos.md). El dato va en una frase, nunca con burlas ni tratamientos, y sin cambiar un mito por otro.

## Programas estudiados

Un programa es una intervención probada en estudios, con su página en `/programas/` y una línea en su ficha del glosario. Antes de escribir o revisar uno, lee [references/programas.md](references/programas.md). Informa de qué es y qué se sabe, con el peso de las pruebas dicho con palabras; nunca lo recomienda para un caso concreto.

## Legibilidad automática

```bash
node .claude/skills/lenguaje-claro/scripts/legibilidad.mjs src/content/glosario/*.md
```

El script calcula el índice **INFLESZ** (Barrio-Cantalejo et al., 2008), la adaptación de la fórmula de Szigriszt-Pazos que se usa para textos de salud en español. También lista las frases de más de 30 palabras y las palabras a revisar según la guía de estilo. Acepta Markdown, YAML o texto plano, y también lee de la entrada estándar. Con `--estricto` termina con error si hay avisos, para poder usarlo en el CI.

| INFLESZ | Tramo |
|---|---|
| < 40 | Muy difícil |
| 40-55 | Algo difícil |
| 55-65 | Normal |
| 65-80 | Bastante fácil |
| > 80 | Muy fácil |

**La nota orienta, no manda.** Como referencia, 65 o más en el glosario y las señales; por debajo de 55, revisa el texto. Los textos de salud que superan 55 tienen más probabilidades de leerse y entenderse. Pero el índice solo cuenta sílabas y palabras por frase: no sabe si el texto se entiende. Una ficha corta da un índice poco estable, y una palabra larga pero precisa («discapacidad intelectual», «subestimar», «alexitimia») baja la nota sin que el texto sea peor. Por eso nunca se cambia una palabra precisa por otra más corta o más vaga solo para subir la nota. Lo que sí se corrige siempre son las frases de más de 30 palabras. Un texto puede puntuar bien y estar mal escrito.

## Lista de comprobación final

- [ ] La primera frase dice qué es, sin jerga.
- [ ] Hay al menos un ejemplo con una escena concreta.
- [ ] Cada afirmación que no sea obvia tiene su fuente, y el texto respeta su peso.
- [ ] El apartado «En niñas» tiene fuente o dice «Sin datos sobre niñas».
- [ ] Nada sugiere un diagnóstico ni culpa a la familia.
- [ ] Los términos siguen la guía, y cada aviso del script se ha corregido o tiene un motivo.
- [ ] Ninguna frase pasa de 30 palabras. Si el INFLESZ baja de 55, se ha revisado el texto, sin cambiar palabras precisas por otras más vagas.
- [ ] La ficha termina con algo útil: qué observar, qué preguntar o adónde ir.
- [ ] Los enlaces dicen adónde llevan, y los tecnicismos enlazan al glosario.
- [ ] Está puesta la fecha de revisión.

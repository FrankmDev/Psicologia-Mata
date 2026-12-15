import type { BlogPost } from './blog';
import estimulacion from '../assets/estimulacion-cognitiva.avif';
import evaluacion from '../assets/evaluacion.avif';
import primeraSesion from '../assets/primera-sesion-psicologia.avif';
import psicologia from '../assets/psicologia.avif';
import estres from '../assets/estres.avif';
import terapia from '../assets/terapia.avif';

/** Artículos editoriales del blog (misma estructura que los de blog.ts). */
export const editorialPosts: Record<string, BlogPost> = {
  'ansiedad-en-navidad': {
    slug: 'ansiedad-en-navidad',
    title: 'Ansiedad en Navidad: por qué aumenta y cómo cuidarte',
    seoTitle: 'Ansiedad en Navidad: por qué aumenta y cómo cuidarte',
    seoDescription: 'La ansiedad suele aumentar en Navidad por compromisos, duelo y presión social. Señales, pequeños respiros que ayudan y cuándo pedir ayuda psicológica en Córdoba.',
    keywords: 'ansiedad en Navidad, estrés en fiestas, presión familiar Navidad, duelo Navidad, soledad en Navidad, psicóloga ansiedad Córdoba',
    excerpt: 'La Navidad concentra en pocos días reuniones, gasto, balances y ausencias. Por qué la ansiedad puede aumentar en estas fechas, señales a las que prestar atención y pequeños respiros que ayudan.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '4 min',
    category: 'Ansiedad',
    image: estres,
    imageAlt: 'Cuaderno y espacio de reflexión, imagen ilustrativa',
    content: `
      <p>Llega diciembre y, junto a las luces, a muchas personas les llega también un nudo en el estómago. La Navidad concentra en pocos días lo que el resto del año repartimos: reuniones familiares, gasto económico, balances de fin de año y el recuerdo de quienes ya no están. No es extraño que la ansiedad aumente justo en estas fechas, aunque «debería» ser un tiempo feliz.</p>

      <h2>Por qué diciembre remueve tanto</h2>
      <ul>
        <li><strong>Presión por estar bien.</strong> El mensaje social es de alegría obligatoria, y sentirse mal en Navidad puede vivirse como un fracaso personal. No lo es.</li>
        <li><strong>Sobrecarga de compromisos.</strong> Cenas, compras y visitas agotan, sobre todo si tiendes a complacer a los demás.</li>
        <li><strong>Duelo y soledad.</strong> Las sillas vacías se notan más en estas fechas, y la soledad duele más cuando todo parece celebración.</li>
        <li><strong>Cambios de rutina.</strong> Dormimos peor, comemos distinto y abandonamos hábitos que nos sostenían. El cuerpo lo nota, y la ansiedad también.</li>
      </ul>

      <h2>Señales de que la ansiedad está ocupando demasiado</h2>
      <p>Cuesta conciliar el sueño o te despiertas pensando en todo; te notas irritable por cosas pequeñas; evitas planes que antes te apetecían; sientes tensión en el cuello, el pecho o el estómago; y tu cabeza no para de anticipar lo peor. Si varias de estas señales se mantienen durante semanas, conviene prestarles atención.</p>
      <p>Si quieres profundizar en cómo distinguir una respuesta puntual de un malestar que se mantiene, puedes leer el artículo sobre <a href="/blog/ansiedad-persistente-tratamiento-psicologico/">ansiedad persistente: cómo reconocerla y cuándo consultar</a>.</p>

      <h2>Tres pequeños respiros que ayudan</h2>
      <ol>
        <li><strong>Elige tus compromisos.</strong> No tienes que asistir a todo. Decir que no a una cena que te desborda, con amabilidad y sin largas justificaciones, es una forma de cuidado.</li>
        <li><strong>Protege un rato diario de calma.</strong> Veinte minutos sin pantallas ni obligaciones —un paseo, una infusión, música— le dicen a tu sistema nervioso que puede bajar la guardia.</li>
        <li><strong>Cuida lo básico.</strong> Horarios de sueño parecidos, algo de movimiento diario y moderación con el alcohol hacen más por tu ansiedad que cualquier truco rápido.</li>
      </ol>
      <p>Para otras ideas prácticas, consulta la <a href="/blog/gestion-ansiedad/">guía para gestionar la ansiedad cuando el cuerpo se activa</a>.</p>

      <h2>Cuándo pedir ayuda</h2>
      <p>Si la ansiedad limita tu vida —tu trabajo, tu descanso o tus relaciones— o si el malestar se mantiene pasada la Navidad, <a href="/servicios/ansiedad-cordoba/">la terapia puede ayudarte</a> a entender qué la mantiene encendida y a trabajar con herramientas concretas. En mi consulta de Córdoba atiendo presencial y online; la sesión individual dura 50 minutos. Puedes escribirme por <a href="https://wa.me/34697733060?text=${encodeURIComponent('Hola, me gustaría pedir información sobre terapia para la ansiedad.')}" target="_blank" rel="noopener noreferrer">WhatsApp al 697 733 060</a> y valoramos tu caso sin compromiso.</p>

      <div class="article-cta">
        <p>¿Quieres conocer las opciones de atención psicológica?</p>
        <p>Consulta cómo trabajo la <a href="/servicios/ansiedad-cordoba/">terapia individual para la ansiedad en Córdoba</a>: presencial, online o a domicilio en determinados casos.</p>
        <a href="/servicios/ansiedad-cordoba/">Ver terapia para la ansiedad</a>
      </div>

      <div class="article-warning">
        <p>Este artículo es divulgativo y no sustituye una valoración profesional. Si te sientes en crisis o en riesgo, llama al 112.</p>
      </div>
    `
  },
  'depresion-senales-cuando-pedir-ayuda': {
    slug: 'depresion-senales-cuando-pedir-ayuda',
    title: 'Depresión: señales, diferencias con la tristeza y cuándo pedir ayuda',
    seoTitle: 'Depresión: señales, diferencias con tristeza y ayuda',
    seoDescription: 'Cómo distinguir la tristeza de la depresión: señales frecuentes, qué ayuda, cómo es la terapia psicológica y cuándo pedir ayuda profesional en Córdoba.',
    keywords: 'depresión síntomas, tristeza o depresión, señales de depresión, cuándo ir al psicólogo por depresión, psicóloga depresión Córdoba, terapia depresión',
    excerpt: 'La tristeza es una emoción normal; la depresión es un malestar que se mantiene y afecta a la vida diaria. Señales a las que prestar atención, qué ayuda y cuándo pedir ayuda profesional.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '6 min',
    category: 'Salud Mental',
    image: terapia,
    imageAlt: 'Espacio de consulta psicológica, imagen ilustrativa',
    faq: [
      { question: '¿Cuánto tiempo tiene que durar la tristeza para considerarla depresión?', answer: 'La Organización Mundial de la Salud describe el episodio depresivo como un estado de ánimo deprimido o una pérdida de interés que se mantiene la mayor parte del día, casi todos los días, durante al menos dos semanas. Aun así, no hace falta esperar a cumplir un plazo para pedir ayuda si te preocupa cómo estás.' },
      { question: '¿La depresión se cura sola?', answer: 'A veces el estado de ánimo mejora con el tiempo, pero cuando el malestar se mantiene o limita tu vida conviene valorarlo con un profesional en lugar de esperar a que pase.' },
      { question: '¿Qué tratamiento recomienda la psicología para la depresión?', answer: 'Las terapias psicológicas con más respaldo incluyen la activación conductual, la terapia cognitivo-conductual, la terapia interpersonal y la terapia de resolución de problemas. En cuadros moderados o graves puede valorarse además tratamiento médico.' },
      { question: '¿Puedo pedir cita sin derivación médica?', answer: 'Sí. Puedes contactar directamente con la consulta; si conviene una valoración médica o psiquiátrica, te lo indicaré.' }
    ],
    content: `
      <p>Casi todo el mundo se siente triste, apagado o sin ganas de vez en cuando, sobre todo tras una pérdida, un cambio importante o una etapa de mucha exigencia. Eso no es una enfermedad. La pregunta útil no es «¿estoy deprimido o no?», sino otra más práctica: <strong>¿cuánto dura, cuánto se nota y cuánto está limitando mi vida?</strong></p>

      <div class="article-callout"><p><strong>En pocas palabras:</strong> la tristeza suele estar ligada a un motivo y va y viene. La depresión se mantiene durante semanas, afecta al sueño, a la energía, a la concentración y al interés por las cosas, y condiciona el trabajo y las relaciones. Tiene tratamiento, y pedir ayuda pronto suele facilitar el camino.</p></div>

      <h2>Tristeza y depresión: en qué se parecen y en qué no</h2>
      <p>La tristeza es una emoción que cumple una función: nos avisa de que algo importa o de que hemos perdido algo. Suele tener un motivo reconocible, cambia a lo largo del día y deja espacio para momentos de alivio, de risa o de disfrute.</p>
      <p>En la depresión, ese malestar se vuelve más persistente y más amplio. No solo duele: apaga. Cuesta sentir interés o placer, la energía baja y aparece la sensación de que nada va a cambiar. La Organización Mundial de la Salud describe un episodio depresivo como un estado de ánimo deprimido o una pérdida de interés que se mantiene la mayor parte del día, casi todos los días, durante al menos dos semanas.<sup><a href="#ref-1">1</a></sup></p>

      <h2>Señales que conviene no pasar por alto</h2>
      <ul>
        <li><strong>Ánimo bajo mantenido,</strong> con sensación de vacío, desesperanza o ganas de llorar sin un motivo claro.</li>
        <li><strong>Pérdida de interés o de disfrute</strong> por actividades, personas o aficiones que antes importaban.</li>
        <li><strong>Cansancio constante</strong> y dificultad para empezar tareas, incluso las sencillas.</li>
        <li><strong>Cambios en el sueño y el apetito:</strong> dormir mucho más o mucho menos, comer más o perder las ganas de comer.</li>
        <li><strong>Dificultad para concentrarte o decidir,</strong> con la sensación de ir más lento.</li>
        <li><strong>Autocrítica intensa o culpa</strong> desproporcionada, y la idea de ser una carga o de no valer.</li>
        <li><strong>Aislamiento:</strong> evitar a la gente o dejar de contestar mensajes porque no hay energía.</li>
      </ul>
      <p>No hace falta cumplir toda la lista ni reconocerte en cada punto. En algunas personas la depresión se nota menos como tristeza y más como irritabilidad, agotamiento o una desconexión que cuesta explicar. Una lista orienta, pero no diagnostica: lo importante es el conjunto, la duración y el impacto en tu día a día.</p>

      <h2>Qué puede ayudar</h2>
      <p>La depresión es un problema frecuente y tiene tratamiento. Según la Organización Mundial de la Salud, los tratamientos psicológicos son la primera línea de intervención, entre ellos la activación conductual, la terapia cognitivo-conductual, la terapia interpersonal y la terapia de resolución de problemas. En depresión moderada o grave, los antidepresivos pueden combinarse con la psicoterapia; no se consideran necesarios en la depresión leve.<sup><a href="#ref-1">1</a></sup> La decisión sobre medicación corresponde siempre a un médico o psiquiatra.</p>
      <p>Mientras decides qué hacer, algunos pasos pequeños pueden sostenerte:</p>
      <ol>
        <li><strong>Mantén una rutina mínima.</strong> Horarios de sueño y comidas parecidos cada día dan estructura cuando la motivación falta.</li>
        <li><strong>Haz algo pequeño aunque no te apetezca.</strong> Un paseo corto o una llamada de cinco minutos. La motivación suele llegar después de empezar, no antes.</li>
        <li><strong>No te aísles del todo.</strong> Cuéntaselo a una persona de confianza; no hace falta explicarlo todo.</li>
        <li><strong>Modera el alcohol.</strong> Puede empeorar el sueño y el ánimo.</li>
      </ol>
      <p>Estos pasos acompañan, pero no sustituyen una valoración profesional cuando el malestar se mantiene.</p>

      <h2>Cómo trabajo la depresión en terapia</h2>
      <p>En mi consulta de Córdoba trabajo principalmente con terapia cognitivo-conductual. Empezamos por entender cómo es tu situación: desde cuándo, qué ha cambiado, cómo duermes, qué has dejado de hacer y qué te dices a ti mismo. A partir de ahí acordamos pasos pequeños y realistas para recuperar actividad, descanso y relaciones, y trabajamos los pensamientos autocríticos que mantienen el malestar. Si hace falta una valoración médica o psiquiátrica, te lo indico y puedo coordinarme con quien te atienda.</p>
      <p>Puedes ver cómo es el proceso, la modalidad y el coste en la página de <a href="/servicios/depresion-cordoba/">terapia para la depresión en Córdoba</a>. Si el malestar viene acompañado de preocupación constante o tensión, también puede ayudarte conocer la <a href="/servicios/ansiedad-cordoba/">terapia para la ansiedad</a>, porque ambas suelen presentarse juntas.</p>

      <h2>Cuándo pedir ayuda</h2>
      <p>Conviene consultar si el ánimo bajo o la falta de interés se mantienen durante semanas, si afectan a tu trabajo, tus relaciones o tu cuidado personal, o si notas que te cuesta cada vez más hacer cosas que antes hacías sin pensar. No hace falta «estar muy mal» para pedir ayuda, ni esperar a que llegue una crisis.</p>
      <p><strong>Si tienes pensamientos de hacerte daño o de que sería mejor no estar, no esperes.</strong> Si hay riesgo inmediato, llama al 112. El 024 es la línea de atención a la conducta suicida del Ministerio de Sanidad: es gratuita, confidencial y atiende las 24 horas, tanto a quien lo está pasando mal como a familiares y allegados.<sup><a href="#ref-2">2</a></sup></p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Cuánto tiene que durar para ser depresión?</h3><p>La OMS habla de al menos dos semanas con ánimo bajo o pérdida de interés casi todos los días. Si te preocupa cómo estás, no hace falta esperar a cumplir ese plazo para pedir ayuda.</p></div>
        <div class="article-card"><h3>¿Se pasa sola?</h3><p>A veces mejora con el tiempo, pero si se mantiene o limita tu vida conviene valorarlo con un profesional en lugar de esperar.</p></div>
        <div class="article-card"><h3>¿Qué terapia funciona?</h3><p>Las terapias psicológicas con más respaldo incluyen la activación conductual y la terapia cognitivo-conductual. En cuadros moderados o graves puede añadirse tratamiento médico.</p></div>
        <div class="article-card"><h3>¿Necesito derivación médica?</h3><p>No. Puedes pedir cita directamente; si conviene una valoración médica, te lo indicaré.</p></div>
      </div>

      <div class="article-cta">
        <p>¿Llevas semanas sintiéndote así?</p>
        <p>Consulta cómo trabajo la <a href="/servicios/depresion-cordoba/">terapia para la depresión en Córdoba</a>: presencial, online o a domicilio en determinados casos. Sesión individual de 50 minutos, 60 €.</p>
        <a href="/servicios/depresion-cordoba/">Ver terapia para la depresión</a>
      </div>

      <div class="article-warning">
        <p>Este artículo es divulgativo y no sustituye una valoración profesional. Si te sientes en crisis o en riesgo, llama al 112 o al 024.</p>
      </div>

      <h2>Fuentes consultadas</h2>
      <ol class="article-references">
        <li id="ref-1">Organización Mundial de la Salud. <a href="https://www.who.int/news-room/fact-sheets/detail/depression" target="_blank" rel="noopener noreferrer">Depressive disorder (depression), nota descriptiva</a>.</li>
        <li id="ref-2">Ministerio de Sanidad. <a href="https://www.sanidad.gob.es/linea024/" target="_blank" rel="noopener noreferrer">Línea 024 de atención a la conducta suicida</a>.</li>
      </ol>
    `
  },
  'evaluacion-neuropsicologica-cuando-consultar': {
    slug: 'evaluacion-neuropsicologica-cuando-consultar',
    title: 'Evaluación neuropsicológica: cuándo consultar y cómo funciona',
    seoTitle: 'Evaluación neuropsicológica: cuándo consultar y cómo funciona',
    seoDescription: 'Qué puede aportar una evaluación neuropsicológica, cuándo plantearla y qué suele ocurrir en el proceso. Información clara, sin autodiagnósticos.',
    keywords: 'evaluación neuropsicológica, cuándo hacer evaluación neuropsicológica, pruebas de memoria, evaluación cognitiva Córdoba, neuropsicóloga Córdoba',
    excerpt: 'Una evaluación neuropsicológica puede ayudar a describir cambios en memoria, atención u otras funciones. No diagnostica por sí sola todas sus causas ni sustituye la valoración médica.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '7 min',
    category: 'Salud Cognitiva',
    image: evaluacion,
    imageAlt: 'Material de valoración psicológica, imagen ilustrativa',
    faq: [
      { question: '¿Necesito un diagnóstico médico antes de solicitar una evaluación?', answer: 'No siempre. La primera conversación permite conocer el motivo y valorar si una evaluación neuropsicológica encaja o si conviene consultar otro servicio sanitario.' },
      { question: '¿Una evaluación confirma que tengo Alzheimer?', answer: 'No por sí sola. El diagnóstico requiere integrar la historia, la exploración clínica y, cuando procede, pruebas médicas y la valoración de otros profesionales.' },
      { question: '¿Cuánto dura una evaluación neuropsicológica?', answer: 'Depende de la pregunta, las pruebas seleccionadas y el número de encuentros. Como referencia, una evaluación ronda los 90–120 minutos; el alcance exacto se acuerda antes de empezar.' },
      { question: '¿Qué ocurre si las pruebas no muestran dificultades?', answer: 'Los resultados se interpretan junto con la entrevista y el contexto. Una puntuación aislada no confirma ni descarta por sí sola todas las posibles dificultades.' }
    ],
    content: `
      <p>Una evaluación neuropsicológica estudia cómo están funcionando capacidades como la memoria, la atención, el lenguaje, la orientación o la planificación. Puede ser útil cuando una persona o su entorno observan cambios que se repiten, generan preocupación o interfieren con tareas habituales. Su propósito es describir el perfil cognitivo y orientar los siguientes pasos; no ofrece por sí sola una explicación médica definitiva.</p>

      <div class="article-callout"><p><strong>En pocas palabras:</strong> se puede consultar si hay cambios que preocupan, aunque todavía no exista un diagnóstico. La evaluación comienza con una entrevista, continúa con pruebas elegidas según el motivo y termina con una devolución que explica qué se observó y cuáles son los límites de los resultados.</p></div>

      <h2>Cuándo puede tener sentido consultar</h2>
      <p>No hace falta esperar a que una dificultad sea grave. Puede ser razonable preguntar por una valoración cuando se observan cambios sostenidos en memoria reciente, atención, lenguaje, orientación, organización o resolución de tareas. También cuando la persona siente que algo ha cambiado y quiere comprenderlo mejor, o cuando otro profesional sanitario ha recomendado explorar una función concreta.</p>
      <p>La cuestión importante no es cuántas veces se olvida una palabra, sino el patrón: qué ha cambiado respecto a la forma habitual de desenvolverse, desde cuándo ocurre y qué impacto tiene. Por ejemplo, no es lo mismo olvidar una cita aislada que empezar a tener dificultades frecuentes para organizar gestiones que antes se resolvían sin ayuda. Estos ejemplos sirven para describir una preocupación, no para concluir un diagnóstico.</p>

      <h2>Qué información puede aportar</h2>
      <p>Según el motivo de consulta, una evaluación puede explorar distintas áreas y fortalezas. Entre ellas pueden estar la memoria, la atención, el lenguaje, la orientación y algunas funciones ejecutivas, como planificar o cambiar de tarea. No todas las personas necesitan las mismas pruebas: la selección depende de la pregunta que se intenta responder y de las características de quien consulta.</p>
      <p>Las pruebas aportan datos, pero no se interpretan en el vacío. También importan la historia de la persona, su formación, el idioma, la visión y la audición, el estado emocional, el descanso, la salud general y la medicación. Una evaluación cuidadosa pone los resultados en contexto y explica qué se puede y qué no se puede inferir.</p>

      <h2>Cómo suele desarrollarse el proceso</h2>
      <h3>1. Entrevista y motivo de consulta</h3>
      <p>Se conversa sobre los cambios observados, cuándo empezaron, cómo afectan al día a día y qué espera aclarar la persona. Con su consentimiento, puede resultar útil que alguien cercano aporte ejemplos concretos, sin sustituir la voz de quien consulta.</p>
      <h3>2. Selección y realización de pruebas</h3>
      <p>La profesional elige tareas estandarizadas apropiadas para el objetivo. Algunas pruebas pueden requerir más de una sesión o descansos; el tiempo total depende del alcance acordado. Si se propone una modalidad online, conviene aclarar antes qué pruebas pueden administrarse válidamente a distancia y qué condiciones técnicas hacen falta.</p>
      <h3>3. Devolución e informe</h3>
      <p>Al finalizar, se explican los resultados de forma comprensible, las áreas que destacan y las limitaciones de la evaluación. El proceso incluye un informe; antes de comenzar te explico qué contiene, cuántos encuentros contempla y para qué uso está preparado.</p>

      <h2>Qué no puede concluir una prueba por sí sola</h2>
      <p>Una puntuación baja en una tarea no identifica automáticamente la causa. Fatiga, ansiedad, ánimo bajo, problemas sensoriales, efectos de medicación y otras circunstancias pueden influir en el rendimiento. Del mismo modo, un resultado dentro del rango esperado no descarta siempre todas las dificultades que una persona experimenta en su contexto cotidiano.</p>
      <p>Las recomendaciones clínicas para valorar una posible demencia contemplan la historia de la persona, información de alguien que la conozca cuando sea posible, exploración física y cognitiva y la consideración de causas potencialmente reversibles. NICE recomienda considerar pruebas neuropsicológicas especializadas cuando todavía no está claro si hay deterioro cognitivo, cuál puede ser su origen o qué subtipo se debe valorar.<sup><a href="#ref-1">1</a></sup> Por eso, una evaluación psicológica puede formar parte de un proceso más amplio y no debe presentarse como sustituto de la atención médica.</p>

      <h2>Cómo prepararte sin convertirlo en un examen</h2>
      <ul class="article-checklist">
        <li>Anota dos o tres ejemplos concretos que expliquen qué te preocupa y desde cuándo lo notas.</li>
        <li>Si quieres, lleva una lista de medicación y antecedentes relevantes para comentarlos con los profesionales sanitarios que te atienden.</li>
        <li>Pregunta con antelación cuánto durará el proceso, qué precio tiene y qué incluye el informe.</li>
        <li>No practiques ejercicios de internet para intentar mejorar una puntuación: el objetivo no es aprobar, sino entender la situación con información válida.</li>
        <li>Si otra persona te acompaña, acuerda antes qué información quieres compartir y mantén tu participación en las decisiones.</li>
      </ul>

      <h2>Cuándo buscar primero atención médica</h2>
      <p>Si el cambio cognitivo aparece de forma brusca, empeora rápidamente o viene acompañado de confusión marcada, pérdida del habla, debilidad, alteraciones del equilibrio u otros síntomas físicos nuevos, no lo atribuyas sin más a la edad ni esperes a una cita de psicología: solicita valoración sanitaria urgente. Ante cambios progresivos, la atención primaria puede revisar posibles factores de salud y orientar una derivación si hace falta.</p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Necesito un diagnóstico médico?</h3><p>No siempre. Puedes plantear una consulta por cambios que te preocupan; durante la primera conversación se valora cuál es el paso adecuado.</p></div>
        <div class="article-card"><h3>¿La prueba confirma Alzheimer?</h3><p>No. Una evaluación neuropsicológica aporta información cognitiva, pero no establece por sí sola todas las causas médicas ni sustituye un diagnóstico clínico.</p></div>
        <div class="article-card"><h3>¿Cuánto dura?</h3><p>La duración depende de las pruebas y del objetivo. Como referencia, entre 90 y 120 minutos; el alcance total se acuerda antes de empezar.</p></div>
        <div class="article-card"><h3>¿Se puede realizar online?</h3><p>Puede hacerse online cuando procede. No todas las pruebas o situaciones son apropiadas a distancia; se acuerda caso a caso.</p></div>
      </div>

      <div class="article-cta">
        <p>¿Te preocupa un cambio en memoria o atención?</p>
        <p>Puedes pedir información sobre la <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica en Córdoba</a>. Antes de reservar, pregunta por el alcance, la duración y el precio.</p>
        <a href="tel:+34697733060">Llamar al 697 733 060</a>
      </div>

      <h2>Fuentes consultadas</h2>
      <ol class="article-references">
        <li id="ref-1">National Institute for Health and Care Excellence. <a href="https://www.nice.org.uk/guidance/ng97/chapter/recommendations" target="_blank" rel="noopener noreferrer">Dementia: assessment, management and support for people living with dementia and their carers (NG97)</a>.</li>
        <li id="ref-2">National Institute on Aging. <a href="https://www.nia.nih.gov/health/health-care-professionals-information/assessing-cognitive-impairment-older-patients" target="_blank" rel="noopener noreferrer">Assessing Cognitive Impairment in Older Patients</a>.</li>
      </ol>
    `
  },
  'estimulacion-cognitiva-domicilio': {
    slug: 'estimulacion-cognitiva-domicilio',
    title: 'Estimulación cognitiva a domicilio: objetivos, proceso y para quién',
    seoTitle: 'Estimulación cognitiva a domicilio: para quién y cómo',
    seoDescription: 'Qué es la estimulación cognitiva a domicilio, cómo se organiza y qué preguntas conviene hacer antes de empezar. Sin promesas de prevención o curación.',
    keywords: 'estimulación cognitiva a domicilio, estimulación cognitiva personas mayores, ejercicios cognitivos domicilio Córdoba, estimulación cognitiva online',
    excerpt: 'El trabajo a domicilio permite adaptar actividades al entorno de la persona. Antes de empezar, conviene concretar el objetivo y distinguir estimulación de evaluación o tratamiento médico.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '7 min',
    category: 'Salud Cognitiva',
    image: estimulacion,
    imageAlt: 'Material para una actividad cognitiva, imagen ilustrativa',
    faq: [
      { question: '¿En qué consiste una sesión a domicilio?', answer: 'En realizar actividades planificadas y adaptadas a la persona en su casa. La sesión dura entre 45 y 60 minutos; el desplazamiento y el coste se confirman antes de reservar.' },
      { question: '¿La estimulación cognitiva previene el Alzheimer?', answer: 'No se puede prometer que un programa individual prevenga o detenga una enfermedad. El servicio se presenta como actividad cognitiva adaptada, no como cura ni garantía.' },
      { question: '¿Hace falta una evaluación antes?', answer: 'Depende del objetivo y de la situación. Si hay cambios de memoria que preocupan, conviene valorar si primero se necesita una evaluación o una consulta médica.' },
      { question: '¿También puede hacerse online?', answer: 'Se ofrece online y a domicilio en Córdoba. Se acuerda cuál es adecuada para la persona y para las actividades previstas.' }
    ],
    content: `
      <p>La estimulación cognitiva a domicilio consiste en proponer actividades para ejercitar distintas capacidades mentales en el entorno cotidiano de una persona. Puede resultar práctica si desplazarse es difícil o si trabajar desde casa facilita la participación. No es un test de memoria ni una promesa de evitar una demencia: el objetivo, la adecuación y el seguimiento deben explicarse antes de empezar.</p>

      <div class="article-callout"><p><strong>Respuesta rápida:</strong> en mi consulta ofrezco estimulación cognitiva online o a domicilio en Córdoba, en sesiones de 45–60 minutos. El precio se confirma al consultar. Si hay cambios cognitivos nuevos o progresivos, pregunta también si conviene una evaluación profesional.</p></div>

      <h2>Qué significa trabajar la cognición</h2>
      <p>Las actividades cognitivas pueden implicar memoria, atención, lenguaje, orientación, razonamiento o planificación. El término es amplio y puede incluir propuestas muy distintas; por eso es importante conocer qué se hará, con qué propósito y cómo se adaptará a los intereses y capacidades de la persona. Resolver pasatiempos genéricos no equivale automáticamente a un programa profesional.</p>
      <p>La persona no debería tener que «demostrar» que recuerda. Las tareas se plantean como actividades, con un nivel manejable y oportunidades para participar, conversar y elegir. Si algo genera frustración o no tiene sentido para quien lo realiza, es razonable hablarlo y ajustar la propuesta.</p>

      <h2>Para quién puede ser una opción</h2>
      <p>Puede consultarse cuando una persona mayor busca incorporar actividades cognitivamente estimulantes a su rutina o cuando la familia quiere explorar un servicio individual y adaptado. También puede interesar cuando las dificultades de movilidad hacen más cómodo recibir atención en casa, si el profesional considera que ese formato es viable.</p>
      <p>No todas las personas necesitan el mismo tipo de apoyo. Si hay olvidos que se repiten, cambios que van a más o dificultades nuevas para desenvolverse, conviene aclarar primero qué está ocurriendo. La estimulación cognitiva no identifica la causa de esos cambios y no reemplaza una evaluación médica o neuropsicológica.</p>

      <h2>Cómo se organiza un proceso a domicilio</h2>
      <h3>1. Contacto y contexto</h3>
      <p>Se pregunta por las preferencias de la persona, sus intereses, el motivo de consulta y las condiciones prácticas del domicilio. Si participa un familiar, su presencia debe acordarse con la persona atendida siempre que pueda decidirlo.</p>
      <h3>2. Objetivos de actividad</h3>
      <p>Se aclara qué se busca ejercitar y qué actividades pueden ser agradables o significativas. Un objetivo concreto podría ser mantener una rutina de tareas variadas o trabajar con materiales relacionados con una afición; no se debería prometer que eso revertirá una enfermedad.</p>
      <h3>3. Sesiones y revisión</h3>
      <p>La duración es de 45–60 minutos. Se puede consultar con qué frecuencia se recomienda empezar, cómo se revisa la participación y qué condiciones llevan a pausar o cambiar el trabajo. El coste y el posible desplazamiento se confirman antes de reservar.</p>

      <h2>Domicilio u online: qué preguntar</h2>
      <ul class="article-checklist">
        <li>¿Qué zonas de Córdoba cubre la atención a domicilio y tiene coste de desplazamiento?</li>
        <li>¿Qué objetivo tendrá cada sesión y cómo se adaptan las actividades a la persona?</li>
        <li>¿Qué precio tiene y cuánto dura cada sesión?</li>
        <li>¿Se necesita valoración previa, especialmente si hay cambios recientes de memoria?</li>
        <li>¿Qué privacidad y apoyo técnico hacen falta para la modalidad online?</li>
        <li>¿Cómo se respetan las preferencias de la persona si un familiar coordina la cita?</li>
      </ul>

      <h2>Lo que sabemos y lo que no debe prometerse</h2>
      <p>Las recomendaciones clínicas distinguen intervenciones específicas de actividades generales. Por ejemplo, NICE recomienda ofrecer terapia de estimulación cognitiva grupal a personas con demencia leve o moderada en determinadas condiciones; eso no demuestra que cualquier actividad individual a domicilio tenga el mismo efecto.<sup><a href="#ref-1">1</a></sup> La guía de la OMS sobre reducción del riesgo cognitivo también analiza hábitos e intervenciones a nivel poblacional, no garantiza el resultado de un servicio concreto para una persona.<sup><a href="#ref-2">2</a></sup></p>
      <p>Por eso no es adecuado afirmar que una sesión «previene el Alzheimer», recupera una función perdida o detiene un deterioro. Un servicio responsable explica su alcance, reconoce incertidumbres y orienta a una valoración sanitaria si aparecen señales que lo requieren.</p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Qué ocurre en una sesión?</h3><p>Se realizan actividades adaptadas al objetivo y a la persona en su entorno. La duración es de 45–60 minutos.</p></div>
        <div class="article-card"><h3>¿Para quién puede estar indicada?</h3><p>La adecuación se valora individualmente. No todas las dificultades de memoria se resuelven con el mismo recurso.</p></div>
        <div class="article-card"><h3>¿Previene la demencia?</h3><p>No se puede prometer prevención ni curación. La estimulación es una intervención de actividad cognitiva, no una garantía médica.</p></div>
        <div class="article-card"><h3>¿Cuánto cuesta?</h3><p>El precio se confirma al consultar. Pregunta por la tarifa de la sesión y el posible desplazamiento a tu zona antes de reservar.</p></div>
      </div>

      <div class="article-cta">
        <p>¿Quieres consultar la opción a domicilio en Córdoba?</p>
        <p>Pregunta por disponibilidad, tarifa y cómo se valoraría el objetivo en tu situación. Si te preocupan cambios de memoria, también puedes consultar la <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica</a>.</p>
        <a href="tel:+34697733060">Llamar al 697 733 060</a>
      </div>

      <h2>Fuentes consultadas</h2>
      <ol class="article-references">
        <li id="ref-1">National Institute for Health and Care Excellence. <a href="https://www.nice.org.uk/guidance/ng97/chapter/recommendations" target="_blank" rel="noopener noreferrer">Dementia: assessment, management and support for people living with dementia and their carers (NG97)</a>.</li>
        <li id="ref-2">World Health Organization. <a href="https://www.who.int/publications-detail-redirect/risk-reduction-of-cognitive-decline-and-dementia" target="_blank" rel="noopener noreferrer">Risk reduction of cognitive decline and dementia: WHO guidelines</a>.</li>
      </ol>
    `
  },
  'mi-madre-padre-olvida-cosas-que-hacer': {
    slug: 'mi-madre-padre-olvida-cosas-que-hacer',
    title: 'Mi madre o mi padre empieza a olvidar cosas: qué observar y cuándo consultar',
    seoTitle: 'Mi madre o mi padre olvida cosas: cuándo consultar',
    seoDescription: 'Cómo hablar sobre cambios de memoria, qué ejemplos observar y cuándo pedir una valoración profesional, sin adelantarse a un diagnóstico.',
    keywords: 'mi madre olvida cosas, mi padre tiene olvidos, problemas de memoria personas mayores, cuándo consultar por olvidos, evaluación neuropsicológica familia',
    excerpt: 'Si has notado cambios de memoria en tu madre o tu padre, empieza por observar situaciones concretas y hablarlo con respeto. Un olvido no permite diagnosticar la causa.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '8 min',
    category: 'Salud Cognitiva',
    image: primeraSesion,
    imageAlt: 'Conversación de acompañamiento, imagen ilustrativa',
    faq: [
      { question: '¿Cómo hablo con mi madre o mi padre sobre los olvidos?', answer: 'Elige un momento tranquilo, habla desde ejemplos concretos y explica tu preocupación sin atribuir un diagnóstico. Pregunta cómo lo está viviendo y escucha su perspectiva.' },
      { question: '¿Debo pedir cita sin que lo sepa?', answer: 'Puedes pedir información general, pero es importante respetar la autonomía y privacidad de la persona. Siempre que sea posible, invítala a participar en la decisión.' },
      { question: '¿Un olvido significa demencia?', answer: 'No. La memoria puede cambiar por motivos distintos y un olvido aislado no permite diagnosticar. Si el cambio preocupa o afecta la vida diaria, conviene consultar.' },
      { question: '¿A quién conviene consultar primero?', answer: 'Ante cambios persistentes o nuevos, la atención primaria puede valorar la salud general y orientar el siguiente paso. Una evaluación neuropsicológica puede considerarse según el motivo.' }
    ],
    content: `
      <p>Notar que tu madre o tu padre olvida más cosas puede inquietarte. La reacción más útil no suele ser discutir si «es la edad» ni concluir que existe una enfermedad, sino reunir ejemplos concretos, preguntarle cómo lo vive y valorar con ella si quiere consultar. Un cambio de memoria puede tener causas diferentes y no se puede diagnosticar desde una lista de señales.</p>

      <div class="article-callout"><p><strong>Primer paso práctico:</strong> anota qué ocurrió, cuándo, si se ha repetido y qué impacto tuvo. Si los cambios son nuevos, van a más o afectan tareas cotidianas, anima a pedir una valoración sanitaria. Si el cambio es brusco o viene con síntomas neurológicos, busca atención urgente.</p></div>

      <h2>Qué observar sin convertirte en vigilante</h2>
      <p>Busca cambios respecto a la forma habitual de desenvolverse, no fallos aislados. Puede servir anotar si cuesta más gestionar una tarea conocida, seguir una conversación, organizar una cita o encontrar el camino en un lugar familiar. Es más informativo registrar varios ejemplos con fecha que repetir preguntas de memoria o poner a prueba a la persona.</p>
      <p>También importa qué otras cosas han cambiado: sueño, estado de ánimo, audición o visión, salud física, medicación, rutina y situaciones recientes. Estos datos no explican por sí solos el motivo, pero ayudan a los profesionales a comprender el contexto. Las recomendaciones NICE plantean recoger la historia de la persona y, cuando sea posible y con cuidado, información de alguien que la conozca bien.<sup><a href="#ref-1">1</a></sup></p>

      <h2>Cómo iniciar la conversación</h2>
      <p>Elige un momento tranquilo y habla desde tu preocupación, no desde una conclusión. Por ejemplo: «He notado que últimamente te cuesta encontrar algunas cosas que antes llevabas con facilidad. ¿Tú también lo has notado? ¿Te gustaría que lo comentáramos con tu médica?»</p>
      <ul class="article-checklist">
        <li>Describe una situación concreta y reciente, sin acumular reproches de meses.</li>
        <li>Pregunta cómo lo está viviendo la persona y qué le gustaría hacer.</li>
        <li>Evita discutir, corregir cada palabra o hablar de ella como si no estuviera presente.</li>
        <li>Ofrece acompañamiento, pero respeta que participe en la decisión y en la consulta.</li>
        <li>Si no quiere hablar en ese momento, puedes volver a plantearlo otro día con calma.</li>
      </ul>

      <h2>Cuándo pedir una valoración</h2>
      <p>Es razonable consultar si los olvidos se repiten, si otras personas cercanas también observan un cambio, si hay dificultades nuevas en tareas cotidianas o si la propia persona está preocupada. La atención primaria puede revisar el estado de salud general y considerar causas que requieren atención médica. Según la situación, podría recomendar otras valoraciones.</p>
      <p>Una <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica</a> puede ayudar a describir memoria, atención y otras funciones cuando esa pregunta es pertinente. No determina por sí sola todas las causas médicas ni sustituye una exploración sanitaria. NICE recomienda pruebas cognitivas y considerar evaluación neuropsicológica especializada en algunos casos donde persisten dudas sobre el deterioro o su origen.<sup><a href="#ref-1">1</a></sup></p>

      <h2>Cuándo no conviene esperar</h2>
      <p>Si la confusión aparece de manera repentina, la persona deja de poder orientarse, tiene dificultad para hablar, debilidad en un lado, una caída con golpe en la cabeza u otro síntoma físico intenso, busca atención sanitaria urgente. No lo atribuyas simplemente a la edad ni intentes resolverlo con ejercicios de memoria.</p>

      <h2>Cómo acompañar sin quitar autonomía</h2>
      <p>Es comprensible querer resolverlo todo por un padre o una madre cuando aparece preocupación. Sin embargo, hacer las tareas en su lugar sin preguntarle puede reducir su participación y generar tensión. Pregunta qué apoyo desea, ofrece opciones concretas y acuerda con ella qué información compartir con familiares o profesionales. La privacidad y la dignidad siguen importando aunque haya dificultades.</p>
      <p>Si necesita acompañamiento, pueden preparar una lista breve de ejemplos y preguntas para la cita. La finalidad no es demostrar que algo va mal, sino describir lo observado con precisión y saber qué pasos recomienda el equipo sanitario.</p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Olvidar cosas significa demencia?</h3><p>No necesariamente. Hay distintas causas posibles y hace falta una valoración adecuada si los cambios preocupan o afectan la vida diaria.</p></div>
        <div class="article-card"><h3>¿Qué anoto antes de consultar?</h3><p>Ejemplos concretos, desde cuándo ocurren, si se repiten y qué tarea cotidiana se ha visto afectada. Evita hacer pruebas caseras.</p></div>
        <div class="article-card"><h3>¿Puedo hablar con la profesional como familiar?</h3><p>Puedes pedir información general. La conversación sobre la atención y el intercambio de información clínica deben respetar el consentimiento y la privacidad de tu familiar.</p></div>
        <div class="article-card"><h3>¿A qué profesional acudo primero?</h3><p>La atención primaria puede valorar la salud general. Según el caso, se puede considerar evaluación neuropsicológica u otra derivación sanitaria.</p></div>
      </div>

      <div class="article-cta">
        <p>¿Quieres orientación sobre una valoración cognitiva?</p>
        <p>Puedes consultar el servicio de <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica en Córdoba</a>. La decisión y el consentimiento de la persona mayor siguen siendo centrales.</p>
        <a href="tel:+34697733060">Llamar al 697 733 060</a>
      </div>

      <h2>Fuentes consultadas</h2>
      <ol class="article-references">
        <li id="ref-1">National Institute for Health and Care Excellence. <a href="https://www.nice.org.uk/guidance/ng97/chapter/recommendations" target="_blank" rel="noopener noreferrer">Dementia: assessment, management and support for people living with dementia and their carers (NG97)</a>.</li>
        <li id="ref-2">National Institute on Aging. <a href="https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging" target="_blank" rel="noopener noreferrer">Memory Problems, Forgetfulness, and Aging</a>.</li>
      </ol>
    `
  },
  'olvidos-normales-edad-senales': {
    slug: 'olvidos-normales-edad-senales',
    title: 'Olvidos normales con la edad y señales para pedir una valoración',
    seoTitle: 'Olvidos normales con la edad: señales para consultar',
    seoDescription: 'Diferencias orientativas entre despistes ocasionales y cambios de memoria que afectan al día a día. Cuándo pedir una valoración, sin autodiagnóstico.',
    keywords: 'olvidos normales edad, memoria personas mayores señales, cuándo preocuparse por olvidos, pérdida de memoria envejecimiento, cambios cognitivos edad',
    excerpt: 'Olvidar de vez en cuando dónde dejaste algo no significa necesariamente que haya una enfermedad. Importa si el patrón cambia, se repite y afecta a actividades cotidianas.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '7 min',
    category: 'Salud Cognitiva',
    image: estimulacion,
    imageAlt: 'Actividad de atención y memoria, imagen ilustrativa',
    faq: [
      { question: '¿Es normal olvidar nombres con la edad?', answer: 'A veces puede costar encontrar una palabra o un nombre y recordarlo después. Un cambio que se repite o interfiere con tareas diarias merece comentarse con un profesional.' },
      { question: '¿Cuándo debo preocuparme por un olvido?', answer: 'Si los cambios son frecuentes, progresivos, afectan actividades conocidas o preocupan a la persona o su entorno, conviene pedir una valoración; no implica un diagnóstico concreto.' },
      { question: '¿Una lista de señales puede diagnosticar demencia?', answer: 'No. Las listas orientan sobre cuándo consultar, pero no sustituyen una historia clínica, una evaluación profesional ni las pruebas médicas que puedan ser necesarias.' },
      { question: '¿Qué hago si el cambio aparece de repente?', answer: 'Una confusión súbita o cambios neurológicos nuevos requieren valoración sanitaria urgente, no una espera para ver si se resuelven con ejercicios.' }
    ],
    content: `
      <p>Con la edad puede ocurrir que una persona tarde más en recordar un nombre, necesite más tiempo para aprender algo nuevo o se dé cuenta de que dejó las llaves en otro sitio. Un despiste ocasional no permite concluir que haya deterioro. Conviene consultar cuando el patrón cambia de forma persistente, se repite o empieza a interferir con actividades habituales.</p>

      <div class="article-callout"><p><strong>La diferencia práctica:</strong> fíjate en si la persona recuerda más tarde, puede reconstruir lo ocurrido y mantiene su autonomía en tareas conocidas; o si el problema se repite, dificulta actividades que antes resolvía y otras personas también observan un cambio. Esta comparación orienta una conversación, no diagnostica.</p></div>

      <h2>Despistes que pueden ocurrir de vez en cuando</h2>
      <p>Puede pasar que alguien olvide una cita y luego la recuerde, tarde un poco en encontrar una palabra o no recuerde dónde dejó un objeto, pero pueda reconstruir sus pasos. La National Institute on Aging describe algunos cambios ocasionales de este tipo como compatibles con olvidos leves asociados a la edad.<sup><a href="#ref-1">1</a></sup></p>
      <p>Eso no significa que cualquier cambio deba normalizarse. La propia persona puede notar que algo no le resulta igual, y es válido consultarlo aunque los ejemplos parezcan pequeños. Si hay preocupación, el objetivo de una consulta es comprender el contexto y decidir si hace falta explorar más.</p>

      <h2>Señales que conviene comentar con un profesional</h2>
      <p>Presta atención al impacto y a la repetición, no solo al tipo de error. Por ejemplo, preguntar varias veces lo mismo sin recordar la respuesta, perderse en un recorrido familiar, tener dificultad nueva para manejar una tarea conocida o dejar de participar en una actividad por no poder seguirla son cambios que merecen comentarse.</p>
      <p>La Alzheimer's Association distingue entre cambios ocasionales —como olvidar a veces una cita y recordarla después— y dificultades que alteran la vida diaria, como problemas frecuentes para organizar tareas conocidas o seguir una conversación.<sup><a href="#ref-2">2</a></sup> La comparación es orientativa; no sirve para que familiares o lectores diagnostiquen Alzheimer.</p>

      <div class="article-table-wrap">
        <table>
          <thead><tr><th>Ejemplo ocasional</th><th>Conviene pedir orientación si…</th></tr></thead>
          <tbody>
            <tr><td>Olvidar a veces dónde se dejó algo y poder buscarlo siguiendo los pasos habituales.</td><td>Perder objetos con frecuencia y no poder reconstruir qué ocurrió o dónde buscarlos.</td></tr>
            <tr><td>Tardar en recordar una palabra y encontrarla más tarde.</td><td>Los cambios de lenguaje dificultan conversaciones o tareas que antes eran familiares.</td></tr>
            <tr><td>Confundirse con el día de la semana y corregirlo después.</td><td>Perder la orientación temporal o espacial de forma repetida, sobre todo en situaciones conocidas.</td></tr>
            <tr><td>Necesitar más tiempo para organizar una gestión nueva.</td><td>Empezar a tener dificultades frecuentes con tareas conocidas que afectan a la vida cotidiana.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Hay más de una posible explicación</h2>
      <p>La memoria y la concentración pueden verse influidas por la salud física, el sueño, el estado de ánimo, la audición, la visión, el estrés y algunos medicamentos, entre otros factores. Por eso no es seguro atribuir automáticamente un olvido a una demencia o a la edad. Una consulta sanitaria ayuda a revisar qué información falta y qué evaluación puede ser pertinente.</p>

      <h2>Qué hacer si te preocupa tu memoria o la de alguien cercano</h2>
      <ol>
        <li>Describe ejemplos concretos y cuándo ocurrieron, sin etiquetar a la persona.</li>
        <li>Pregunta si ella también ha notado cambios y si desea comentarlo con atención primaria.</li>
        <li>Reúne información práctica sobre salud, descanso, medicación y tareas afectadas para la consulta.</li>
        <li>Si hay dudas sobre memoria, atención u otras funciones, pregunta si procede una <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica</a>.</li>
      </ol>
      <p>La guía NICE recomienda explorar la historia de la persona, el impacto en su vida diaria y posibles factores que puedan afectar a la cognición antes de concluir una causa.<sup><a href="#ref-3">3</a></sup> Una evaluación profesional integra más información que una lista de síntomas.</p>

      <h2>Cuándo es urgente</h2>
      <p>Un cambio de memoria que aparece de golpe junto con confusión intensa, dificultad para hablar, debilidad, alteración del equilibrio, fiebre o un golpe reciente necesita atención sanitaria urgente. No esperes a una sesión de estimulación cognitiva ni intentes valorar el problema con pruebas caseras.</p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Olvidar nombres es siempre una señal de alarma?</h3><p>No. Puede ocurrir que una palabra tarde en aparecer. La frecuencia, el cambio respecto a lo habitual y el impacto ayudan a decidir si conviene consultar.</p></div>
        <div class="article-card"><h3>¿Los olvidos normales se pueden distinguir en casa?</h3><p>Solo de forma orientativa. Un cuadro comparativo no diagnostica ni descarta un problema; consulta si existe una preocupación sostenida.</p></div>
        <div class="article-card"><h3>¿Se puede hacer una evaluación sin diagnóstico previo?</h3><p>Se puede preguntar por una primera valoración. La profesional orienta si una evaluación neuropsicológica tiene sentido o si conviene otro recurso.</p></div>
        <div class="article-card"><h3>¿Un cambio súbito puede esperar?</h3><p>No si aparece confusión intensa u otros síntomas físicos nuevos. Busca atención sanitaria urgente.</p></div>
      </div>

      <div class="article-cta">
        <p>Si los cambios de memoria se repiten, puedes pedir orientación</p>
        <p>Consulta el servicio de <a href="/servicios/evaluacion-neuropsicologica/">evaluación neuropsicológica</a> y confirma qué tipo de valoración encaja con la situación.</p>
        <a href="tel:+34697733060">Llamar al 697 733 060</a>
      </div>

      <h2>Fuentes consultadas</h2>
      <ol class="article-references">
        <li id="ref-1">National Institute on Aging. <a href="https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging" target="_blank" rel="noopener noreferrer">Memory Problems, Forgetfulness, and Aging</a>.</li>
        <li id="ref-2">Alzheimer's Association. <a href="https://www.alz.org/alzheimers-dementia/10_signs" target="_blank" rel="noopener noreferrer">10 Early Signs and Symptoms of Alzheimer's and Dementia</a>.</li>
        <li id="ref-3">National Institute for Health and Care Excellence. <a href="https://www.nice.org.uk/guidance/ng97/chapter/recommendations" target="_blank" rel="noopener noreferrer">Dementia: assessment, management and support (NG97)</a>.</li>
      </ol>
    `
  },
  'precio-psicologo-cordoba-cuanto-cuesta': {
    slug: 'precio-psicologo-cordoba-cuanto-cuesta',
    title: 'Cuánto cuesta ir al psicólogo en Córdoba y qué incluye una sesión',
    seoTitle: 'Cuánto cuesta ir al psicólogo en Córdoba | Tarifas',
    seoDescription: 'Precio de la terapia psicológica en Córdoba: individual 60 €, pareja 70 €, familiar 80 €. Qué incluye cada sesión y qué preguntar antes de reservar.',
    keywords: 'precio psicólogo Córdoba, cuánto cuesta psicólogo Córdoba, precio psicóloga sesión, tarifa terapia pareja Córdoba, precio terapia individual',
    excerpt: 'El coste depende del tipo de servicio y de su duración. Estas son mis tarifas en Córdoba, qué incluye cada sesión y qué conviene preguntar antes de reservar con cualquier profesional.',
    date: '15 Diciembre 2026',
    dateShort: '15 Dic',
    readTime: '6 min',
    category: 'Psicología en Córdoba',
    image: psicologia,
    imageAlt: 'Espacio de consulta psicológica, imagen ilustrativa',
    faq: [
      { question: '¿Cuánto cuesta una sesión de terapia individual en Córdoba?', answer: 'En mi consulta, 60 euros por una sesión de 50 minutos, presencial u online.' },
      { question: '¿Cuánto cuesta la terapia de pareja?', answer: 'La sesión de terapia de pareja cuesta 70 euros y dura 60 minutos.' },
      { question: '¿La primera consulta es gratuita?', answer: 'No tiene una tarifa distinta: la primera sesión individual cuesta lo mismo que las siguientes, 60 € por 50 minutos. Antes de reservar puedes escribirme o llamarme para resolver dudas prácticas.' },
      { question: '¿Cuánto cuesta una evaluación neuropsicológica?', answer: 'El presupuesto se concreta tras una primera conversación, porque depende del motivo de consulta, de las pruebas necesarias y del número de encuentros. Te explico por adelantado qué incluye y cuánto cuesta.' }
    ],
    content: `
      <p>El precio de ir al psicólogo en Córdoba cambia según el tipo de servicio, la duración de la sesión y lo que incluye el proceso. En mi consulta, la terapia individual cuesta 60 € por sesión de 50 minutos, la terapia de pareja 70 € por sesión de 60 minutos y la terapia familiar 80 € por sesión de 75 minutos. Son mis tarifas, no un promedio de la ciudad, y las mantengo claras desde el primer contacto.</p>

      <div class="article-callout"><p><strong>Tarifas de la consulta:</strong> terapia individual, 60 € / 50 minutos; terapia de pareja, 70 € / 60 minutos; terapia familiar, 80 € / 75 minutos. Evaluación neuropsicológica y estimulación cognitiva: presupuesto tras una primera conversación. <a href="/servicios/#tarifas">Ver el listado completo de servicios y tarifas</a>.</p></div>

      <h2>Qué precio tiene cada servicio</h2>
      <div class="article-table-wrap">
        <table>
          <thead><tr><th>Servicio</th><th>Tarifa</th><th>Duración</th></tr></thead>
          <tbody>
            <tr><td>Terapia individual</td><td>60 €</td><td>50 minutos</td></tr>
            <tr><td>Terapia de pareja</td><td>70 €</td><td>60 minutos</td></tr>
            <tr><td>Terapia familiar</td><td>80 €</td><td>75 minutos</td></tr>
            <tr><td>Evaluación neuropsicológica</td><td>A consultar</td><td>Referencia de 90–120 minutos; el total depende del número de encuentros</td></tr>
            <tr><td>Estimulación cognitiva</td><td>A consultar</td><td>45–60 minutos</td></tr>
          </tbody>
        </table>
      </div>
      <p>La primera sesión sirve para que me cuentes el motivo de consulta y para explicarte cómo trabajo. No tiene una tarifa distinta: cuesta lo mismo que el resto de sesiones individuales.</p>

      <h2>Qué puede incluir una sesión de psicología</h2>
      <p>En una sesión individual suele haber tiempo para revisar qué te trae, explorar el contexto, acordar un foco de trabajo y conversar sobre los siguientes pasos. El contenido concreto depende de la fase del proceso y de los objetivos; una primera cita no necesariamente incluye una evaluación completa ni una devolución diagnóstica.</p>
      <p>En terapia de pareja participan las dos personas y se explora el patrón relacional que quieren trabajar. En terapia familiar se valora quién necesita participar y con qué objetivo. En una evaluación neuropsicológica, el presupuesto depende del número y tipo de pruebas, del tiempo de devolución y del alcance del informe: te lo explico antes de empezar.</p>

      <h2>Qué preguntar antes de reservar con cualquier profesional</h2>
      <ul class="article-checklist">
        <li>Cuál es el precio de la primera sesión y de las siguientes.</li>
        <li>Cuánto dura el encuentro y qué incluye exactamente.</li>
        <li>Si la modalidad online tiene el mismo precio que la presencial.</li>
        <li>En evaluaciones, cuántos encuentros y qué tipo de informe contempla el presupuesto.</li>
        <li>Qué política existe para cambios o cancelaciones.</li>
        <li>Si el servicio se adapta a tu motivo o si conviene otro profesional o recurso.</li>
      </ul>
      <p>Preguntar por estos detalles no es desconfianza: forma parte de tomar una decisión informada. Una profesional debe poder explicarte con claridad el encuadre y los límites de lo que ofrece.</p>

      <h2>Presencial en Córdoba u online</h2>
      <p>Mi consulta está en C/ Rodríguez Sánchez, 9, 14003 Córdoba, y también atiendo online por videollamada cuando el formato es adecuado para tu situación. En la estimulación cognitiva a domicilio, el posible coste de desplazamiento se confirma según la zona antes de reservar.</p>

      <h2>Preguntas frecuentes</h2>
      <div class="article-grid">
        <div class="article-card"><h3>¿Cuánto cuesta una psicóloga en Córdoba?</h3><p>No existe una tarifa única para toda la ciudad. En mi consulta, la terapia individual cuesta 60 €, la de pareja 70 € y la familiar 80 €, con duraciones distintas.</p></div>
        <div class="article-card"><h3>¿La primera sesión es gratuita?</h3><p>No tiene una tarifa distinta: cuesta 60 € por 50 minutos, igual que las siguientes sesiones individuales. Si antes quieres resolver dudas, puedes escribirme o llamarme.</p></div>
        <div class="article-card"><h3>¿Se paga por sesión o por mes?</h3><p>Las tarifas son por sesión. Si tienes dudas sobre la frecuencia o el calendario, lo hablamos en la primera conversación.</p></div>
        <div class="article-card"><h3>¿La evaluación neuropsicológica cuesta lo mismo?</h3><p>No tiene una tarifa cerrada: el presupuesto depende de los encuentros, la duración y el informe. Te lo detallo antes de empezar.</p></div>
      </div>

      <div class="article-cta">
        <p>¿Quieres confirmar una tarifa o resolver una duda práctica?</p>
        <p>Consulta la página de <a href="/servicios/">servicios de psicología en Córdoba</a> o llámame y te explico qué incluye el servicio que estás valorando.</p>
        <a href="tel:+34697733060">Llamar al 697 733 060</a>
      </div>
    `
  }
};

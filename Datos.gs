/**
 * BIBLIA DE AUDITORÍA DE SISTEMAS – FAMILIA ISO 9000 (Grupo 7)
 * Datos.gs: fichas técnicas base (ISO 9001:2015, ISO 19011:2018, ISO/IEC 90003:2018).
 *
 * Orden de campos de F():
 *   norma, numeral, título, palabra clave, etiquetas (sinónimos para el buscador),
 *   objetivo de control, [evidencias], prueba/técnica recomendada, riesgo asociado.
 *
 * Estas fichas se copian a la hoja "Fichas" con el menú "Biblia ISO 9000 > Cargar fichas".
 * Si la hoja no existe, la app usa directamente este listado como respaldo.
 */
function F(norma, numeral, titulo, keyword, tags, objetivo, evidencia, prueba, riesgo) {
  return { norma, numeral, titulo, keyword, tags, objetivo, evidencia, prueba, riesgo };
}

const N9001 = 'ISO 9001:2015';
const N19011 = 'ISO 19011:2018';
const N90003 = 'ISO/IEC 90003:2018';

const FICHAS = [
  // ───────────────────────── ISO 9001:2015 ─────────────────────────
  F(N9001, '4.1', 'Comprensión de la organización y de su contexto', 'Contexto',
    'DOFA, PESTEL, cuestiones internas y externas, entorno',
    'Asegurar que la organización identifica y revisa las cuestiones internas y externas que afectan los resultados del SGC.',
    ['Análisis DOFA / PESTEL vigente', 'Actas de revisión del contexto', 'Cuestiones del contexto tratadas en la revisión por la dirección'],
    'Inspección documental del análisis de contexto y de su fecha de actualización; indagación a la alta dirección sobre cambios recientes.',
    'SGC desalineado con la realidad del negocio; riesgos y oportunidades sin identificar.'),

  F(N9001, '4.2', 'Necesidades y expectativas de las partes interesadas', 'Partes interesadas',
    'stakeholders, requisitos, clientes, proveedores, reguladores',
    'Determinar las partes interesadas pertinentes y sus requisitos, y hacer seguimiento a esa información.',
    ['Matriz de partes interesadas con sus requisitos', 'Normograma / requisitos legales y contractuales', 'Evidencia de actualización periódica'],
    'Inspección de la matriz y cruce con contratos y quejas recibidas para detectar requisitos omitidos.',
    'Incumplimiento de requisitos de clientes, entes de control u otros actores; pérdida de confianza.'),

  F(N9001, '4.3', 'Determinación del alcance del SGC', 'Alcance del SGC',
    'exclusiones, no aplicabilidad, límites, sedes',
    'Definir los límites y la aplicabilidad del SGC, justificando cualquier requisito declarado como no aplicable.',
    ['Alcance como información documentada', 'Justificación de requisitos no aplicables', 'Certificado vigente (si aplica)'],
    'Inspección del alcance y observación de sedes y procesos para confirmar que lo declarado coincide con la operación real.',
    'Exclusiones indebidas que dejan procesos críticos sin control; certificación engañosa.'),

  F(N9001, '4.4', 'Sistema de gestión de la calidad y sus procesos', 'Enfoque a procesos',
    'mapa de procesos, caracterización, interacción, dueño de proceso',
    'Establecer los procesos del SGC con sus entradas, salidas, secuencia, interacción, responsables e indicadores.',
    ['Mapa de procesos', 'Caracterizaciones de proceso', 'Fichas de indicadores por proceso'],
    'Inspección documental y recorrido (walkthrough) de un proceso de punta a punta comparándolo con su caracterización.',
    'Procesos sin dueño ni control; fallas en las interfaces entre áreas.'),

  F(N9001, '5.1', 'Liderazgo y compromiso (incluye 5.1.2 Enfoque al cliente)', 'Liderazgo',
    'alta dirección, compromiso, rendición de cuentas, enfoque al cliente',
    'Demostrar que la alta dirección responde por la eficacia del SGC y promueve el enfoque al cliente.',
    ['Actas de comité con participación de la dirección', 'Asignación de recursos / presupuesto del SGC', 'Comunicados de la dirección sobre calidad'],
    'Entrevista (indagación) a la alta dirección y verificación de las decisiones registradas en actas.',
    'SGC "de papel" sin respaldo directivo; falta de recursos y de seguimiento.'),

  F(N9001, '5.2', 'Política de la calidad', 'Política de calidad',
    'compromiso de mejora, directriz, marco de objetivos',
    'Asegurar una política apropiada al propósito de la organización, con compromiso de cumplir requisitos y mejorar continuamente.',
    ['Política documentada y aprobada', 'Evidencia de divulgación (intranet, carteleras, inducción)', 'Registro de revisión periódica'],
    'Inspección de la política y entrevista a colaboradores para verificar que la conocen y la entienden.',
    'Falta de dirección común; objetivos sin marco de referencia.'),

  F(N9001, '5.3', 'Roles, responsabilidades y autoridades', 'Roles y responsabilidades',
    'autoridad, organigrama, manual de funciones, perfiles de cargo',
    'Asignar, comunicar y entender las responsabilidades y autoridades de los roles pertinentes del SGC.',
    ['Organigrama vigente', 'Manual de funciones / perfiles de cargo', 'Designación formal del responsable del SGC'],
    'Inspección de perfiles de cargo y entrevista a responsables para confirmar que conocen su autoridad.',
    'Vacíos o duplicidad de funciones; nadie responde por las fallas de calidad.'),

  F(N9001, '6.1', 'Acciones para abordar riesgos y oportunidades', 'Riesgos y oportunidades',
    'pensamiento basado en riesgos, matriz de riesgos, mapa de calor',
    'Determinar riesgos y oportunidades del SGC y planificar acciones proporcionales a su impacto potencial.',
    ['Matriz de riesgos y oportunidades', 'Planes de acción con responsables y fechas', 'Evaluación de eficacia de las acciones'],
    'Inspección de la matriz y re-ejecución de la valoración de una muestra de riesgos con los criterios de la organización.',
    'Eventos no previstos que afectan la conformidad del producto; oportunidades de mejora perdidas.'),

  F(N9001, '6.2', 'Objetivos de la calidad y planificación para lograrlos', 'Objetivos de calidad',
    'metas, KPI, plan de acción, planificación',
    'Establecer objetivos medibles y coherentes con la política, definiendo qué se hará, quién, cuándo y cómo se evaluará.',
    ['Matriz de objetivos e indicadores', 'Planes para lograr los objetivos', 'Reportes periódicos de seguimiento'],
    'Re-ejecución: recalcular un indicador desde los datos fuente y compararlo con el valor reportado.',
    'Desempeño no medible; decisiones basadas en datos erróneos.'),

  F(N9001, '6.3', 'Planificación de los cambios', 'Gestión del cambio',
    'cambios en el SGC, análisis de impacto, planificación',
    'Asegurar que los cambios al SGC se hagan de forma planificada, considerando propósito, recursos y responsabilidades.',
    ['Procedimiento de gestión del cambio', 'Solicitudes de cambio aprobadas', 'Análisis de impacto del cambio'],
    'Selección de una muestra de cambios recientes e inspección de su análisis de impacto y aprobación.',
    'Cambios improvisados que rompen procesos y generan no conformidades.'),

  F(N9001, '7.1.5', 'Recursos de seguimiento y medición', 'Calibración',
    'equipos de medición, trazabilidad metrológica, verificación, metrología',
    'Garantizar que los equipos de medición sean adecuados, estén calibrados o verificados y protegidos contra ajustes no válidos.',
    ['Inventario de equipos de medición', 'Certificados de calibración vigentes', 'Etiquetas de estado de calibración'],
    'Observación en sitio de los equipos y cotejo de su identificación contra los certificados de calibración vigentes.',
    'Mediciones erróneas que permiten liberar productos no conformes.'),

  F(N9001, '7.1.6', 'Conocimientos de la organización', 'Gestión del conocimiento',
    'lecciones aprendidas, know-how, base de conocimiento, relevo',
    'Determinar, conservar y poner a disposición los conocimientos necesarios para operar los procesos.',
    ['Repositorio de lecciones aprendidas', 'Instructivos / base de conocimiento', 'Planes de relevo o transferencia de conocimiento'],
    'Indagación sobre cómo se conserva el conocimiento ante el retiro de personal clave e inspección del repositorio.',
    'Pérdida de conocimiento crítico por rotación de personal.'),

  F(N9001, '7.2', 'Competencia', 'Competencia',
    'formación, capacitación, perfiles, educación, experiencia, evaluación de eficacia',
    'Asegurar que el personal sea competente (educación, formación, experiencia) y evaluar la eficacia de las acciones tomadas.',
    ['Perfiles de cargo con requisitos de competencia', 'Hojas de vida con soportes', 'Registros de capacitación y evaluación de su eficacia'],
    'Muestreo de personal y cotejo de sus soportes contra los requisitos del perfil de cargo.',
    'Errores operativos por personal no calificado.'),

  F(N9001, '7.3', 'Toma de conciencia', 'Toma de conciencia',
    'sensibilización, inducción, reinducción, cultura de calidad',
    'Asegurar que el personal conozca la política, los objetivos, su contribución al SGC y las consecuencias de incumplir.',
    ['Registros de inducción y reinducción', 'Material de sensibilización', 'Resultados de evaluaciones o encuestas al personal'],
    'Entrevista a una muestra de colaboradores sobre la política, los objetivos y su aporte al SGC.',
    'Incumplimientos por desconocimiento del impacto del propio trabajo en la calidad.'),

  F(N9001, '7.4', 'Comunicación', 'Comunicación',
    'comunicación interna, comunicación externa, matriz de comunicaciones',
    'Definir qué, cuándo, a quién, cómo y quién comunica en relación con el SGC.',
    ['Matriz de comunicaciones', 'Actas, boletines o correos institucionales', 'Registros de comunicación con clientes'],
    'Inspección de la matriz y verificación de evidencia de comunicaciones ejecutadas en el periodo auditado.',
    'Información crítica que no llega a tiempo; errores de coordinación.'),

  F(N9001, '7.5', 'Información documentada (incluye 7.5.3 Control)', 'Control documental',
    'documentos, registros, versiones, listado maestro, retención, copias de seguridad',
    'Controlar la creación, aprobación, distribución, versión, conservación y disposición de la información documentada.',
    ['Listado maestro de documentos y registros', 'Control de versiones y aprobaciones', 'Tabla de retención documental y copias de seguridad'],
    'Inspección de documentos en uso en el puesto de trabajo y cotejo de su versión contra el listado maestro.',
    'Uso de documentos obsoletos; pérdida o alteración de registros.'),

  F(N9001, '8.1', 'Planificación y control operacional', 'Control operacional',
    'planificación operativa, criterios de aceptación, plan de calidad',
    'Planificar, implementar y controlar los procesos operativos con criterios definidos y recursos adecuados.',
    ['Planes de calidad u operación', 'Criterios de aceptación documentados', 'Registros de control de los procesos'],
    'Observación de la operación y comparación con los criterios y controles planificados.',
    'Variabilidad del proceso y productos fuera de especificación.'),

  F(N9001, '8.2', 'Requisitos para los productos y servicios', 'Requisitos del cliente',
    'contrato, pedido, revisión de requisitos, PQRS, comunicación con el cliente',
    'Determinar y revisar los requisitos antes de comprometerse a suministrar, gestionando cambios y la comunicación con el cliente.',
    ['Contratos u órdenes revisadas y aprobadas', 'Registros de revisión de requisitos', 'Registros de cambios a pedidos'],
    'Muestreo de pedidos o contratos y verificación de la evidencia de revisión previa a su aceptación.',
    'Compromisos imposibles de cumplir; reclamos e incumplimientos contractuales.'),

  F(N9001, '8.3', 'Diseño y desarrollo de los productos y servicios', 'Diseño y desarrollo',
    'revisión, verificación, validación, entradas, salidas, cambios de diseño',
    'Controlar el diseño con etapas de revisión, verificación y validación, y gestionar sus cambios.',
    ['Plan de diseño y desarrollo', 'Actas de revisión, verificación y validación', 'Registros de cambios de diseño'],
    'Inspección de un proyecto de diseño verificando que cada etapa tenga su registro de revisión, verificación y validación.',
    'Productos que no cumplen el uso previsto; costos de rediseño.'),

  F(N9001, '8.4', 'Control de procesos, productos y servicios suministrados externamente', 'Proveedores',
    'compras, evaluación de proveedores, outsourcing, tercerización, reevaluación',
    'Asegurar que lo suministrado externamente cumpla requisitos mediante selección, evaluación y seguimiento de proveedores.',
    ['Criterios de selección y evaluación de proveedores', 'Evaluaciones y reevaluaciones realizadas', 'Órdenes de compra con requisitos claros'],
    'Muestreo de proveedores críticos y re-ejecución de su evaluación con los criterios definidos.',
    'Insumos o servicios defectuosos que afectan al cliente final.'),

  F(N9001, '8.5.2', 'Identificación y trazabilidad', 'Trazabilidad',
    'lote, identificación, rastreo, estado del producto',
    'Identificar las salidas y su estado, y conservar la trazabilidad cuando sea un requisito.',
    ['Sistema de codificación o lotes', 'Registros de trazabilidad', 'Etiquetas de estado (aprobado / rechazado)'],
    'Prueba de rastreo: tomar un producto final y reconstruir su historia hasta las materias primas (y viceversa).',
    'Imposibilidad de aislar productos defectuosos o de atender un retiro del mercado.'),

  F(N9001, '8.6', 'Liberación de los productos y servicios', 'Liberación de productos',
    'inspección final, aprobación, entrega, criterios de aceptación',
    'Verificar el cumplimiento de requisitos antes de liberar el producto o servicio al cliente.',
    ['Registros de inspección final', 'Evidencia de conformidad con criterios de aceptación', 'Identificación de quién autorizó la liberación'],
    'Muestreo de liberaciones e inspección de los registros de autorización y criterios cumplidos.',
    'Entrega de productos no conformes al cliente.'),

  F(N9001, '8.7', 'Control de las salidas no conformes', 'Producto no conforme',
    'rechazo, reproceso, concesión, cuarentena, salida no conforme',
    'Identificar y controlar las salidas no conformes para prevenir su uso o entrega no intencionada.',
    ['Registros de producto / servicio no conforme', 'Áreas o estados de cuarentena identificados', 'Concesiones autorizadas'],
    'Observación del área de no conformes e inspección de los registros de tratamiento y disposición.',
    'Producto defectuoso que llega al cliente; reincidencia del problema.'),

  F(N9001, '9.1.1 / 9.1.3', 'Seguimiento, medición, análisis y evaluación', 'Indicadores de desempeño',
    'medición, análisis de datos, tablero, tendencias, desempeño',
    'Determinar qué medir, con qué método y cuándo analizar los resultados para evaluar el desempeño y la eficacia del SGC.',
    ['Tablero o batería de indicadores', 'Informes de análisis de datos', 'Actas donde se analizan resultados'],
    'Procedimientos analíticos con CAATs (Excel, ACL, IDEA) sobre series de datos para validar las tendencias reportadas.',
    'Decisiones sin evidencia; problemas detectados tarde.'),

  F(N9001, '9.1.2', 'Satisfacción del cliente', 'Satisfacción del cliente',
    'encuestas, quejas, reclamos, NPS, percepción del cliente',
    'Hacer seguimiento a la percepción de los clientes sobre el grado en que se cumplen sus necesidades y expectativas.',
    ['Encuestas y resultados tabulados', 'Registros de quejas y reclamos', 'Análisis de tendencias y acciones derivadas'],
    'Re-cálculo de los resultados de satisfacción desde los datos fuente y verificación de las acciones tomadas.',
    'Pérdida de clientes sin detectar sus causas.'),

  F(N9001, '9.2', 'Auditoría interna', 'Auditoría interna',
    'programa de auditoría, auditores internos, hallazgos, objetividad',
    'Realizar auditorías a intervalos planificados para verificar la conformidad y la implementación eficaz del SGC.',
    ['Programa anual de auditoría', 'Planes e informes de auditoría', 'Evidencia de competencia e independencia de los auditores'],
    'Inspección del programa frente a lo ejecutado y verificación de que ningún auditor auditó su propio trabajo.',
    'Fallas del SGC no detectadas; auditorías sin objetividad.'),

  F(N9001, '9.3', 'Revisión por la dirección', 'Revisión por la dirección',
    'entradas, salidas, decisiones, conveniencia, adecuación, eficacia',
    'Revisar el SGC a intervalos planificados para asegurar su conveniencia, adecuación, eficacia y alineación estratégica.',
    ['Acta de revisión con todas las entradas de 9.3.2', 'Decisiones y acciones (salidas 9.3.3)', 'Seguimiento a compromisos de revisiones anteriores'],
    'Inspección del acta con lista de chequeo de entradas obligatorias y verificación del cierre de las acciones.',
    'Dirección desinformada; SGC estancado.'),

  F(N9001, '10.2', 'No conformidad y acción correctiva', 'Acción correctiva',
    'no conformidad, análisis de causa raíz, 5 porqués, Ishikawa, eficacia',
    'Reaccionar ante las no conformidades, eliminar su causa raíz y verificar la eficacia de las acciones.',
    ['Registros de NC con análisis de causa raíz', 'Planes de acción con fechas y responsables', 'Verificación de eficacia de las acciones'],
    'Muestreo de NC cerradas verificando el análisis de causa y la evidencia de que el problema no se repitió.',
    'Problemas recurrentes; acciones superficiales que no atacan la causa.'),

  F(N9001, '10.3', 'Mejora continua', 'Mejora continua',
    'PHVA, ciclo Deming, PDCA, innovación, proyectos de mejora',
    'Mejorar continuamente la conveniencia, adecuación y eficacia del SGC.',
    ['Proyectos o planes de mejora', 'Tendencias positivas de indicadores', 'Salidas de la revisión por la dirección'],
    'Análisis de tendencias de indicadores de varios periodos e indagación sobre los proyectos de mejora ejecutados.',
    'Estancamiento y pérdida de competitividad.'),

  // ───────────────────────── ISO 19011:2018 ─────────────────────────
  F(N19011, '4', 'Principios de auditoría', 'Principios de auditoría',
    'integridad, presentación imparcial, debido cuidado profesional, confidencialidad, independencia, enfoque basado en evidencia, enfoque basado en riesgos, ética',
    'Garantizar auditorías fiables y objetivas basadas en 7 principios, entre ellos independencia, confidencialidad y enfoque en evidencia.',
    ['Declaraciones de independencia / conflicto de interés', 'Acuerdos de confidencialidad', 'Código de ética del auditor'],
    'Inspección de las declaraciones de independencia y cruce de asignaciones para detectar auditores evaluando su propia área.',
    'Conclusiones sesgadas o no fiables; fuga de información confidencial.'),

  F(N19011, '5.2 – 5.4', 'Establecimiento del programa de auditoría', 'Programa de auditoría',
    'objetivos del programa, extensión, recursos, frecuencia, riesgos del programa',
    'Establecer un programa con objetivos, extensión, recursos y frecuencia definidos según los riesgos y oportunidades.',
    ['Programa de auditoría aprobado', 'Objetivos del programa', 'Asignación de recursos y auditores'],
    'Inspección del programa verificando que la frecuencia se justifique por la criticidad y el riesgo de cada proceso.',
    'Procesos críticos sin auditar; recursos de auditoría desperdiciados.'),

  F(N19011, '5.6 – 5.7', 'Seguimiento, revisión y mejora del programa de auditoría', 'Seguimiento del programa',
    'revisión del programa, cumplimiento del cronograma, evaluación de auditores, retroalimentación',
    'Hacer seguimiento al cumplimiento del programa y revisarlo para mejorarlo.',
    ['Indicador de cumplimiento del programa', 'Retroalimentación de los auditados', 'Informe de revisión del programa'],
    'Comparación del cronograma planeado frente a las auditorías ejecutadas y verificación de ajustes documentados.',
    'Programa desactualizado e ineficaz.'),

  F(N19011, '6.3', 'Preparación de las actividades de auditoría (plan de auditoría)', 'Plan de auditoría',
    'listas de verificación, documentos de trabajo, criterios, alcance, revisión documental',
    'Preparar la auditoría definiendo objetivos, alcance, criterios, agenda, equipo y documentos de trabajo.',
    ['Plan de auditoría comunicado al auditado', 'Listas de verificación (checklists)', 'Revisión previa de información documentada (6.3.1)'],
    'Inspección del plan verificando que contenga objetivos, alcance, criterios, fechas y equipo auditor.',
    'Auditoría improvisada con cobertura incompleta.'),

  F(N19011, '6.4.3 / 6.4.10', 'Reunión de apertura y reunión de cierre', 'Reunión de apertura y cierre',
    'apertura, cierre, auditado, presentación de hallazgos',
    'Confirmar el plan y las reglas al inicio, y presentar hallazgos y conclusiones al cierre de forma comprendida por el auditado.',
    ['Listas de asistencia', 'Actas de apertura y de cierre', 'Presentación de hallazgos y conclusiones'],
    'Inspección de actas y listas de asistencia; indagación al auditado sobre la claridad de los hallazgos comunicados.',
    'Malentendidos y desacuerdos sobre hallazgos; rechazo del informe.'),

  F(N19011, 'Anexo A.1', 'Aplicación de métodos de auditoría', 'Técnicas de auditoría',
    'inspección, indagación, entrevista, observación, re-ejecución, auditoría remota, in situ, CAATs',
    'Seleccionar métodos (in situ o remotos, con o sin interacción humana) eficaces según los objetivos y riesgos de la auditoría.',
    ['Plan con métodos de auditoría definidos', 'Papeles de trabajo por técnica aplicada', 'Soportes de auditoría remota (capturas, grabaciones) si aplica'],
    'Verificar que la técnica usada sea adecuada al criterio auditado (re-ejecución para cálculos, observación para la operación).',
    'Técnicas débiles (solo entrevistas) que no generan evidencia suficiente.'),

  F(N19011, '6.4.7', 'Recopilación y verificación de la información', 'Evidencia de auditoría',
    'muestreo, papeles de trabajo, entrevistas, observación, evidencia objetiva',
    'Recopilar información mediante muestreo apropiado y verificarla para que sirva como evidencia objetiva.',
    ['Papeles de trabajo', 'Registro de las muestras seleccionadas', 'Notas de entrevistas y observaciones'],
    'Revisión de papeles de trabajo verificando la trazabilidad entre cada hallazgo y su evidencia.',
    'Hallazgos sin sustento; conclusiones impugnables.'),

  F(N19011, '6.4.8', 'Generación de hallazgos de la auditoría', 'Hallazgos de auditoría',
    'no conformidad, conformidad, oportunidad de mejora, criterios, NC mayor, NC menor',
    'Evaluar la evidencia frente a los criterios para clasificar hallazgos (conformidad, no conformidad u oportunidad de mejora).',
    ['Registro de hallazgos con criterio, evidencia y requisito', 'Clasificación de las NC (mayor / menor) si aplica'],
    'Verificar que cada no conformidad cite el requisito específico, la evidencia y una redacción clara.',
    'NC mal redactadas que no permiten corregir; disputas con el auditado.'),

  F(N19011, '6.5', 'Preparación y distribución del informe de auditoría', 'Informe de auditoría',
    'conclusiones, distribución, reporte, 6.4.9',
    'Proporcionar un registro completo, preciso, conciso y claro de la auditoría y sus conclusiones.',
    ['Informe aprobado y distribuido', 'Conclusiones de auditoría (6.4.9)', 'Evidencia de entrega a los destinatarios definidos'],
    'Inspección del informe con lista de contenido mínimo: objetivos, alcance, criterios, hallazgos y conclusiones.',
    'Información incompleta para la toma de decisiones.'),

  F(N19011, '6.7', 'Realización del seguimiento de una auditoría', 'Seguimiento de auditoría',
    'verificación de acciones, cierre de hallazgos, auditoría de seguimiento',
    'Verificar que las acciones derivadas de la auditoría se completen a tiempo y sean eficaces.',
    ['Planes de acción del auditado', 'Evidencia de verificación de cierre', 'Informes de auditorías de seguimiento'],
    'Muestreo de hallazgos cerrados y verificación en sitio de que la acción se implementó realmente.',
    'Hallazgos que quedan abiertos indefinidamente.'),

  F(N19011, '7', 'Competencia y evaluación de los auditores', 'Competencia del auditor',
    'evaluación de auditores, conocimientos, habilidades, comportamiento personal, líder del equipo auditor',
    'Asegurar que los auditores tengan conocimientos, habilidades y comportamiento personal adecuados y evaluados.',
    ['Criterios de competencia definidos', 'Registros de formación y experiencia en auditoría', 'Evaluaciones de desempeño de auditores'],
    'Muestreo de auditores y cotejo de sus soportes contra los criterios de competencia definidos.',
    'Auditorías superficiales o erróneas por falta de pericia.'),

  // ─────────────── ISO/IEC 90003:2018 (guía de ISO 9001 para software) ───────────────
  F(N90003, 'Guía a 8.2 / 8.3.3', 'Requisitos del software', 'Requisitos de software',
    'historias de usuario, especificación, SRS, backlog, trazabilidad de requisitos, no funcionales',
    'Asegurar que los requisitos funcionales y no funcionales estén definidos, revisados, aprobados y trazados.',
    ['Especificación de requisitos (SRS) o backlog aprobado', 'Matriz de trazabilidad requisitos – pruebas', 'Actas de aprobación del cliente'],
    'Prueba de trazabilidad: seleccionar requisitos y rastrearlos hasta sus casos de prueba y su código.',
    'Software que no resuelve la necesidad del cliente; reprocesos costosos.'),

  F(N90003, 'Guía a 8.3.4', 'Verificación y validación del software', 'Pruebas de software',
    'testing, pruebas unitarias, integración, aceptación, UAT, QA, defectos',
    'Verificar que el software cumple su especificación y validar que satisface el uso previsto antes de entregarlo.',
    ['Plan y casos de prueba', 'Reportes de ejecución y de defectos', 'Actas de pruebas de aceptación (UAT)'],
    'Re-ejecución de una muestra de casos de prueba y comparación con los resultados reportados.',
    'Defectos en producción que afectan a usuarios y datos.'),

  F(N90003, 'Guía a 8.5.2', 'Gestión de la configuración del software', 'Gestión de configuración',
    'versiones, Git, línea base, repositorio, SCM, ramas, etiquetas de release',
    'Identificar y controlar los elementos de configuración del software (código, documentos, builds) y sus versiones.',
    ['Plan de gestión de configuración', 'Repositorio con historial (p. ej. Git) y ramas protegidas', 'Líneas base / etiquetas por versión liberada'],
    'Re-ejecución: reconstruir una versión liberada desde su línea base y compararla con la que está en producción.',
    'Despliegue de versiones incorrectas; imposibilidad de reproducir o revertir un release.'),

  F(N90003, 'Guía a 8.3.6 / 8.5.6', 'Control de cambios del software', 'Control de cambios',
    'solicitud de cambio, CAB, pull request, revisión de código, aprobación, changelog',
    'Asegurar que todo cambio al software sea solicitado, evaluado, aprobado, probado y registrado antes de producción.',
    ['Solicitudes de cambio aprobadas', 'Pull requests con revisión de código', 'Registro de cambios (changelog)'],
    'CAAT: extraer el log de despliegues o commits y cruzarlo con los cambios aprobados para detectar cambios no autorizados.',
    'Cambios no autorizados que introducen errores o fraude.'),

  F(N90003, 'Guía a 8.4', 'Software y servicios de terceros', 'Software de terceros',
    'COTS, librerías, open source, dependencias, desarrollo subcontratado, licencias',
    'Controlar el software adquirido, subcontratado o de código abierto que se incorpora al producto.',
    ['Inventario de componentes de terceros', 'Contratos y licencias', 'Evaluación del proveedor de desarrollo'],
    'Inspección del inventario de dependencias (p. ej. package.json) frente a versiones y licencias aprobadas.',
    'Componentes vulnerables, sin soporte o con licencias incumplidas.'),

  F(N90003, 'Guía a 8.6', 'Liberación del software', 'Liberación de software',
    'despliegue, release, paso a producción, notas de versión, entrega',
    'Liberar el software solo cuando se completaron las verificaciones planificadas y existe autorización.',
    ['Checklist de liberación', 'Aprobación del paso a producción', 'Notas de versión (release notes)'],
    'Muestreo de releases verificando aprobación previa y pruebas completas antes de la fecha de despliegue.',
    'Paso a producción de software sin probar.'),

  F(N90003, 'Guía a 8.5.5', 'Actividades posteriores a la entrega (mantenimiento)', 'Mantenimiento de software',
    'soporte, incidencias, tickets, corrección de defectos, ANS, SLA, parches',
    'Gestionar el soporte, el mantenimiento y la corrección de defectos del software después de su entrega.',
    ['Sistema de tickets / incidencias', 'Acuerdos de nivel de servicio (ANS)', 'Registro de defectos corregidos y parches'],
    'CAAT sobre el sistema de tickets: medir tiempos de atención frente al ANS y verificar el cierre de los defectos.',
    'Defectos sin atender; incumplimiento de ANS e insatisfacción del cliente.'),

  F(N90003, 'Guía a 7.1.3', 'Infraestructura y entorno de desarrollo', 'Entorno de desarrollo',
    'herramientas de desarrollo, ambientes, desarrollo, pruebas, producción, separación de ambientes',
    'Proveer y controlar herramientas y ambientes (desarrollo, pruebas, producción) adecuados y separados.',
    ['Inventario de herramientas y versiones', 'Evidencia de separación de ambientes', 'Control de accesos a producción'],
    'Observación e inspección de configuraciones para verificar que desarrolladores no tengan acceso directo a producción.',
    'Cambios directos en producción sin control; resultados no reproducibles.')
];

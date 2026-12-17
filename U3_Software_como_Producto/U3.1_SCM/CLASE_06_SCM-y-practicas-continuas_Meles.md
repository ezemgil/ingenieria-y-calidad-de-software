# Transcripción y Apuntes de Clase: Administración de Configuración de Software y Prácticas Continuas
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Meles  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 06_Administración-de-configuración-de-software-practicas-continuas_Meles.md  

---

## 1. Conceptos Fundamentales de Gestión de Configuración

La **Gestión de Configuración de Software (SCM)** es una disciplina "paraguas" (de soporte) en la ingeniería de software. Su objetivo primordial es **mantener la integridad del producto** a lo largo de todo su ciclo de vida, rastreando y controlando los cambios de sus componentes.

### ¿Qué es la Integridad del Producto?
Significa asegurar que el producto esté completo, que no se pierda el trabajo realizado, y que cumpla consistentemente con lo que el cliente espera (requerimientos funcionales, no funcionales, performance y costos). Se asegura que cada pieza de código se corresponda con un requerimiento y una prueba validada.

### Ítem de Configuración (CI - Configuration Item)
No cualquier archivo es un ítem de configuración. Un ítem de configuración es:
* **Cualquier artefacto que sea salida del proceso de desarrollo** (documento, código fuente, actas de aprobación, base de datos).
* **Sobre el cual necesitamos o queremos conocer el estado de su evolución**.
* *Ejemplo:* El código fuente y el documento de requerimientos *son* ítems de configuración. Las conversaciones de chat informales entre el equipo *no lo son*. Sin embargo, un mensaje de WhatsApp donde el cliente aprueba formalmente un cambio, *sí* puede ser guardado como un ítem si se requiere trazabilidad de esa aprobación. 
* El equipo decide qué elementos entran bajo el control de configuración estableciendo reglas claras en el **Plan de Gestión de Configuración**.

---

## 2. Las Cuatro Actividades de SCM

La gestión de configuración se sustenta en cuatro pilares:

### A. Identificación de Ítems
Consiste en definir:
* **Reglas de Nombrado:** Cómo se llamará cada archivo para identificarlo unívocamente (ej. usar prefijos, sufijos, años o extensiones estandarizadas). Esto evita caos cuando personal nuevo ingresa al proyecto.
* **Estructura del Repositorio:** El repositorio es el contenedor lógico/físico de los ítems. Debe tener una jerarquía de carpetas clara para saber exactamente *dónde* ubicar y guardar cada ítem.

### B. Control de Cambios
Procedimiento formal para administrar la evolución del software.
* **Comité de Control de Cambios (CCB):** Grupo de personas (representantes de distintas áreas) encargado de evaluar el impacto de un cambio solicitado y decidir si se aprueba o se rechaza.
* **Concepto de Configuración:** Es el conjunto de ítems (una "foto" del repositorio) en un momento dado.
* **Línea Base (Baseline):** Es una configuración de ítems que ha sido formalmente revisada y se considera **estable**. Sirve como un hito o "piso firme". Si futuros cambios rompen el sistema, el equipo puede realizar un *rollback* hacia la última línea base segura. (Ej. Se planta una línea base al final de un Sprint, tras pasar todas las pruebas y auditorías).

### C. Auditorías
Se realizan para verificar que lo que se planificó o documentó coincide con la realidad.
* **Auditoría de Configuración Física (PCA):** Verifica que la estructura del repositorio se cumpla (que los ítems existan, estén en la carpeta correcta y respeten las reglas de nombrado).
* **Auditoría de Configuración Funcional (FCA):** Valida que el producto de software construido cumpla con las expectativas del cliente y los requerimientos especificados.
* **Matriz de Rastreabilidad/Trazabilidad:** Es la herramienta clave para las auditorías funcionales. Permite mapear qué requerimiento originó qué documento de diseño, qué bloque de código y qué caso de prueba lo valida.

### D. Informes de Estado
La generación de reportes y registros históricos que dan visibilidad a todo el equipo sobre la evolución del sistema, qué ítems se modificaron, cuándo, por qué y por quién.

---

## 3. Prácticas Continuas (Integración, Entrega y Despliegue)

El control de configuración moderno (utilizando herramientas como Git) permite implementar prácticas avanzadas de automatización. El profesor hace una distinción clara entre tres niveles de madurez técnica:

### 1. Integración Continua (Continuous Integration - CI)
* Los desarrolladores fusionan (mergean) sus cambios de código en una rama principal de forma muy frecuente.
* **Automatización:** Se dispara automáticamente la compilación del código y la ejecución de **pruebas unitarias y de integración**.
* **Objetivo:** Detectar errores de integración rápidamente y asegurar que el código combinado de distintos programadores compila y funciona a nivel básico sin excepciones. 
* *Nota:* Para que CI funcione correctamente, se asume madurez en el equipo, idealmente usando TDD (Test-Driven Development) donde las pruebas se escriben antes o a la par del código.

### 2. Entrega Continua (Continuous Delivery - CD)
* Es el paso siguiente a la Integración Continua.
* Además de las pruebas unitarias y de integración, se ejecutan automáticamente las **pruebas de aceptación de usuario** (simulando clics y comportamientos de usuarios reales).
* **Resultado:** Se genera una versión del software (un artefacto) que está **100% probada y lista para ser enviada a producción**.
* **El Despliegue es Manual:** A pesar de estar lista, la versión se queda esperando en un entorno pre-productivo. Se requiere un evento manual (el clic de un humano o una decisión de negocio) para moverla al servidor de producción.

### 3. Despliegue Continuo (Continuous Deployment)
* El grado máximo de automatización.
* Engloba todo lo anterior, pero **el despliegue a producción se realiza automáticamente** sin intervención humana.
* Si el código pasa todas las pruebas unitarias, de integración y de aceptación, se sube directamente a producción.
* **Requisitos:** Exige una infraestructura extremadamente robusta. Por ejemplo, entornos *Blue/Green Deployment* (Azul/Verde), donde se tienen dos servidores idénticos. El tráfico de usuarios está en el azul; el despliegue automático se hace en el verde oculto, se corren las pruebas finales de humo en el verde, y luego el balanceador de carga redirige el tráfico de usuarios al verde sin tiempo de inactividad (Downtime cero). Si algo falla, el rollback al azul es inmediato.

---

## 4. Notas Prácticas (Repositorios en UTN)
* Durante el año, los alumnos mantendrán un repositorio (Git/GitHub) que funcionará como su Sistema de Gestión de Configuración.
* Deberán establecer un **Plan de SCM**, documentando la jerarquía de carpetas, nombrando estándares explícitamente (ej. el documento de cátedra "01_Guia_UTN.pdf") y declarando cuándo marcarán las líneas base (tags/releases).

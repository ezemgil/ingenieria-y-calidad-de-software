# Transcripción y Apuntes de Clase: Testing de Software
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 10_Testing_Covaro.md  

---

## 1. Definición y Propósito del Testing

El Testing de software es un **proceso destructivo**. Su objetivo principal no es asegurar que el software funciona bien, sino tener una actitud negativa para **encontrar defectos**.
* **Paradigma del Testing:** Un test se considera **exitoso** cuando logra encontrar un defecto. Si un test no encuentra ningún defecto, se considera no exitoso (o bien el software es perfecto, lo cual se asume imposible en la práctica).
* **Costo de Calidad:** Lograr un software confiable requiere que entre el 30% y el 50% del costo total del proyecto se destine a las actividades de testing.

### Error vs. Defecto
Es fundamental diferenciar estos dos conceptos en la gestión de la calidad:
* **Error:** Es una falla o equivocación que se detecta y se corrige **en la misma etapa** en la que fue introducida (ej. un programador escribe mal un bloque de código y en su propia revisión, o revisión de pares, lo nota y lo corrige antes de pasar a testing).
* **Defecto (Bug):** Es un error que no fue detectado a tiempo y logró **trasladarse a una etapa posterior** (ej. un error de programación que recién es descubierto por el tester en la etapa de pruebas del sistema).
* *Por lo tanto, el testing encuentra **defectos**, no errores.*

---

## 2. Clasificación de Defectos: Severidad vs. Prioridad

Cuando se encuentra un defecto, debe ser clasificado bajo dos dimensiones independientes para determinar qué hacer con él:

1. **Severidad (Gravedad técnica):** Indica cuánto daño hace el defecto al funcionamiento del sistema.
   * *Bloqueante:* Impide continuar con la prueba (ej. el botón de "Siguiente" crashea la app).
   * *Crítico:* Los resultados son erróneos o se pierden datos.
   * *Mayor / Menor.*
   * *Cosmético:* Errores visuales, de alineación o de ortografía que no afectan la funcionalidad.
2. **Prioridad (Urgencia de negocio):** Indica qué tan rápido debe ser corregido el defecto.
   * *Aclaración clave:* Un defecto de severidad "Cosmética" puede tener prioridad "Urgente". Por ejemplo, un error de ortografía grosero en la página principal (Home) del banco; técnicamente no rompe nada (baja severidad), pero destruye la imagen de la empresa (altísima prioridad de corrección).

---

## 3. Niveles de Pruebas

Los niveles de prueba van de lo micro a lo macro, como escalones sucesivos en la verificación del software:

1. **Pruebas Unitarias (Unit Testing):** Prueban componentes individuales de código de forma aislada. Son ejecutadas por los **propios desarrolladores** (es la única excepción a la regla de que el programador no debe probar su propio código). Suelen estar fuertemente automatizadas.
2. **Pruebas de Integración:** Prueban cómo interactúan dos o más componentes unitarios cuando se juntan. Suelen ejecutarse de forma incremental. Las realiza el perfil del **Tester**.
3. **Pruebas de Sistema:** Se prueba el sistema completo operando como un todo. Aquí se evalúan tanto los requerimientos funcionales como los no funcionales (performance, seguridad, estrés). Requiere que el **ambiente de prueba sea lo más idéntico posible al ambiente de producción**. Las ejecuta el Tester.
4. **Pruebas de Aceptación (UAT):** Son ejecutadas por el **usuario final o cliente**. Su objetivo ya no es encontrar defectos (aunque pueden aparecer), sino **establecer confianza** de que el sistema construido es el correcto y resuelve su necesidad del negocio (Ej. versiones Beta). 

### Verificación vs. Validación en Testing
* **Verificación (Pruebas Unitarias, Integración, Sistema):** Responde a *"¿Estamos construyendo el sistema correctamente?"* (Acorde a las especificaciones y libre de defectos técnicos).
* **Validación (Pruebas de Aceptación):** Responde a *"¿Estamos construyendo el sistema correcto?"* (El que el cliente realmente quiere y le aporta valor).

---

## 4. Conceptos Clave en el Diseño de Pruebas

### Casos de Prueba (Test Cases)
Un caso de prueba es un conjunto de condiciones, acciones y datos de entrada específicos que permiten determinar si el software funciona como se espera.
* **Componentes clave:** Debe especificar los **datos exactos** a ingresar (ej. "Ingresar usuario: ecovaro, Password: 123") y el **resultado esperado** (ej. "Muestra mensaje de error: contraseña incorrecta").
* **Reproducibilidad:** Un buen caso de prueba garantiza que, si se encuentra un defecto, los pasos exactos puedan ser repetidos para reproducir el error y permitirle al programador aislarlo y corregirlo.

### Ciclo de Prueba y Pruebas de Regresión
* **Ciclo de Prueba:** Es la ejecución completa de un set de Casos de Prueba sobre una versión del sistema. 
* **Regresión:** Al corregir los defectos encontrados en un ciclo, los programadores suelen introducir nuevos defectos colaterales. Por lo tanto, en el siguiente ciclo no basta con probar solo lo que falló antes; se debe realizar una **Prueba de Regresión** (ejecutar todos los casos nuevamente) para asegurar que la nueva versión no haya roto cosas que antes funcionaban.

---

## 5. Estrategias de Pruebas

Dado que **el testing exhaustivo (probar el 100% de las combinaciones posibles) es imposible e inviable**, se utilizan estrategias para maximizar la cantidad de defectos encontrados con la menor cantidad de casos de prueba posibles.

### A. Testing de Caja Negra (Black Box)
* Se evalúa el software sin conocer ni mirar su código interno. Solo interesan las *Entradas* y las *Salidas* resultantes frente a los requerimientos funcionales.
* *Técnicas principales (práctico):* Partición de Equivalencia y Análisis de Valores Límite.
  * **Regla de los límites:** La teoría indica que **los bugs se esconden en las esquinas/límites**. Si un campo acepta valores del 0 al 100.000, los casos de prueba deben enfocarse en probar el 0, el -1, el 100.000 y el 100.001.

### B. Testing de Caja Blanca (White Box)
* Se evalúa el software inspeccionando y conociendo su estructura interna (código fuente). 
* Busca garantizar que todas las sentencias de código y todos los caminos lógicos (If/Else) sean ejecutados al menos una vez durante las pruebas.

---

## 6. Mitos y Paradojas del Testing

* **Mito:** "El testing comienza cuando termina la programación." **Falso.** El testing comienza en la etapa de requerimientos. Apenas se define un requerimiento, ya se pueden escribir sus casos de prueba.
* **Mito:** "El tester es el enemigo del programador." **Falso.** El tester solo hace visible lo invisible. Encontrar defectos es un trabajo en equipo para asegurar la confiabilidad del producto.
* **La Paradoja del Pesticida:** Si se ejecutan exactamente los mismos casos de prueba una y otra vez (especialmente si están automatizados), el sistema generará inmunidad (pasarán en verde) pero los nuevos defectos en otras áreas quedarán ocultos. Los casos de prueba deben renovarse.

---

## 7. Introducción a TDD (Test-Driven Development)

El **Desarrollo Guiado por Pruebas (TDD)** es una técnica avanzada de ingeniería de software (generalmente ágil). 

### El Ciclo TDD (Red -> Green -> Refactor):
1. **Red (Rojo):** Antes de escribir una sola línea de código funcional, el programador escribe la prueba unitaria automatizada para ese requerimiento. Al ejecutarla, la prueba lógicamente falla (da Rojo) porque la función aún no existe.
2. **Green (Verde):** El programador escribe el código *mínimo e indispensable* para que esa prueba pase exitosamente (dé Verde). No importa si el código es feo o ineficiente, solo importa que la prueba pase.
3. **Refactor (Refactorizar):** Una vez en verde, el programador mejora, limpia y optimiza el código interno ("Clean Code") asegurándose de que, tras los cambios, las pruebas sigan pasando en verde.

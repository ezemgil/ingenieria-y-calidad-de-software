# Transcripción y Apuntes de Clase: Testing en Ambientes Ágiles
**Asignatura:** Ingeniería y Calidad de Software  
**Profesor/a:** Covaro  
**Institución:** UTN FRC (Ingeniería en Sistemas de Información)  
**Archivo:** 11_Testing-en-ambientes-agiles_Covaro.md  

---

## 1. Introducción al Testing Ágil
Todo lo aprendido sobre testing en ambientes tradicionales (niveles de prueba, procesos, caja blanca/negra) sigue siendo conceptualmente válido. Sin embargo, el **Testing Ágil** introduce una disrupción cultural y operativa: el testing no es una fase final, sino una **actividad continua integrada** en todo el desarrollo.

### El Manifiesto del Testing Ágil
Propone cambios de mentalidad (valores) respecto al testing tradicional:
* **Construir el mejor sistema** por sobre "romper el sistema" (enfoque constructivo).
* **Prevenir errores** por sobre encontrar errores (calidad desde el diseño).
* **Todo el equipo es responsable** de la calidad, eliminando el "rol aislado del tester" como único garante del testing.
* **Automatizar lo verificable** para liberar valor; el valor real del testing humano está en la exploración y la experiencia, no en repetir un checklist mecánico.

---

## 2. Principios y Prácticas en Testing Ágil

### Principios Fundamentales
* **Testing Continuo:** Se realiza durante toda la iteración, no al final.
* **Todo el equipo hace testing:** No hay una separación artificial entre desarrolladores y testers; ambos colaboran por la calidad.
* **Código Limpio y Feedback Rápido:** Corregir defectos lo más pronto posible para evitar que se propaguen.
* **Test-Driven Development (TDD):** Escribir la prueba automatizada *antes* que el código funcional.
* **Reducción de la sobrecarga de documentación:** Documentar lo justo y necesario; el valor está en el software funcionando y en la comunicación cara a cara.

### Prácticas Concretas
1. **Automatización:** Fundamental para pruebas unitarias, de integración y regresiones de sistema.
2. **Pruebas Exploratorias:** La cara humana y creativa del testing. Se basa en la experiencia del tester para "bucear" en el software y encontrar problemas que las pruebas automatizadas (que solo verifican lo ya conocido) no ven.
3. **ATDD (Acceptance Test-Driven Development):** Desarrollo guiado por pruebas de aceptación (definidas por el usuario/PO).
4. **Pruebas de Regresión Automatizadas:** Vitales en entornos de despliegue continuo para garantizar que nuevas funcionalidades no rompan las existentes.

---

## 3. Desafíos Culturales
El mayor obstáculo en la adopción del testing ágil no es técnico, sino cultural.
* **Cambio de mentalidad:** El tester debe dejar de ser visto como el "policía" que critica el trabajo del desarrollador.
* **Gestión del cambio:** Implica pasar de un modelo de "cero fallas" (ilusorio) a uno de mejora continua y aprendizaje.
* **Manejo de expectativas:** Los stakeholders deben entender que el testing ágil busca reducir el riesgo, no garantizar una ausencia total de bugs desde el inicio.

---

## 4. Cuadrantes del Testing Ágil

Es una herramienta visual que clasifica los tipos de pruebas según su foco y ejecución:

| Cuadrante | Foco | Ejecución | Tipo de Prueba |
| :--- | :--- | :--- | :--- |
| **Q1 (Tecnología)** | Interno | Automatizado | Unitarios, Componentes |
| **Q2 (Negocio)** | Externo | Manual/Auto | Funcionales, Prototipos, Story Tests |
| **Q3 (Negocio)** | Externo | Manual (Exploratorio) | Exploratorio, Usabilidad, Beta, Aceptación |
| **Q4 (Tecnología)** | Interno | Automatizado (Herramientas) | Performance, Seguridad, Estrés |

---

## 5. Automatización y Pirámide de Pruebas
El testing exhaustivo (probar cada combinación posible de datos) es **imposible**. La automatización debe enfocarse estratégicamente:
* **Testing en la base:** Priorizar la automatización de pruebas unitarias y de integración (alto volumen, bajo costo).
* **Testing en el tope:** La parte manual y exploratoria (foco humano) es más valiosa y se realiza en menor cantidad.
* **Integración continua:** Sin automatización del testing (unitario + integración), la Integración Continua es técnicamente imposible de sostener.

---

## 6. Consideraciones para el Trabajo Conceptual (Mapa Mental)
* **Objetivo:** Cada grupo debe tratar una sección específica de la agenda (Manifiesto, Principios, Prácticas, Roles, Desafíos Culturales, Cuadrantes, Automatización).
* **Consigna:**
    * El mapa debe profundizar en el tema asignado (evitar superficialidad).
    * **Todos los temas de la agenda deben estar tratados** por algún grupo.
    * No pueden haber dos mapas iguales.
    * Si la distribución no cubre todos los temas, la nota máxima será 7.
* **Material base:** El libro *Agile Testing* de Lisa Crispin y Janet Gregory (disponible en la UB).

# Parcial 2 2021/2022 (año ambiguo) 4K4 Tema B — "Re-circulá tus prendas"
- Fuente: practico_enunciado_y_resolucion.pdf (10 páginas, fotos/escaneo de baja resolución) | Fecha: impresa "7/06/2021" en el encabezado, pero el pie dice "Ciclo lectivo: 2022 Turno: 4K4" y el texto usa ejemplos "Verano 2022" e "invierno 2022". Probablemente es la plantilla de 2021 reutilizada en 2022, pero no se puede confirmar | Tipo: "Segundo Parcial Práctico", materia "Ingeniería de Software" (nombre anterior de la materia), enunciado + resolución del alumno + corrección | Nota: junto a la firma del docente en la p. 1 se lee "10 (diez)" [lectura probable]; puntajes parciales 40 + 28 + 30 = 98 | Puntaje: 40 + 30 + 30 = 100
- Temas del programa: U4.4 (testing: clases de equivalencia de entrada y salida, casos de prueba con precondiciones/pasos/resultado esperado, caja blanca: cobertura de decisión y de sentencia), U2.3 (User Story con criterios de aceptación y pruebas de usuario como insumo)

> Alumno: [alumno] (el nombre ya venía tachado en rojo en el escaneo). Las hojas de la resolución están numeradas por el alumno ("hoja 1", "hoja 2", …, "hoja 7").
> Mapa de páginas: [p. 1-2] dominio; [p. 3] consigna 1 + tarjeta de la US; [p. 4] consignas 2-3 + código; [p. 5] clases de equivalencia de entrada; [p. 6-7] clases de equivalencia de salida; [p. 8-9] caso de prueba; [p. 10] caja blanca.

## Enunciado

### RE-CIRCULÁ TUS PRENDAS - Tema B [p. 1]
**Glosario:**
- **Marketplaces:** es un sitio de ventas por internet que conecta compradores y vendedores.
- **Segunda selección:** se denomina así a las prendas que tienen alguna falla, mancha u otro defecto menor.
- **Pasarela de pago:** es un servicio online para el cobro de transacciones con tarjetas de débito o crédito.

**Descripción del Dominio**
Un grupo de emprendedores preocupados por el alto impacto ambiental provocado por la industria textil quiere desarrollar una plataforma de moda circular y sustentable para comprar y re-vender prendas únicas. Los emprendedores apuestan a que existe un mercado para compradores de ropa usada, pero no saben si hay personas dispuestas a vender su ropa. A continuación, se transcribe parte de la entrevista realizada al experto en el dominio:

**PO (Product Owner):** Nos cuentan ¿cómo espera que funcione su idea?
**ED (Exp. dominio):** Bueno. Nuestra idea es que las personas puedan vender aquellas prendas que ya no usan y que están como nuevas o -incluso- aún con la etiqueta puesta. La plataforma funcionará como un marketplaces en la cual los clientes podrán comprar prendas, aplicando filtros de búsqueda por distintas categorías (remeras, pantalones, camperas, etc.), marcas y estados (como nueva, nueva con etiqueta, segunda selección o segunda selección con etiqueta). Por otro lado, los vendedores eligen las prendas que desean vender y nos la envían a nosotros para que nos ocupemos de su comercialización. Nuestro proceso arranca desde la selección (donde elegimos la ropa a publicar bajo estrictos controles o la descartamos), fotografiado, publicación para su venta en nuestro ecommerce y, una vez que la prenda se vende, nosotros nos encargamos de la cobranza, de entregarla al cliente y, finalmente, del pago de la ganancia al vendedor. Nuestro modelo de negocio consiste en cobrar un % de comisión al vendedor según el precio de venta, por ejemplo: si el precio de venta es entre 1-$1.000 cobramos un 50%, si es entre $1.001 a $5.000 cobramos un 45%, etc.

**PO:** ¡Buenísimo! Ahora, nos cuentan ¿cómo hago para vender mis prendas? ¿puedo vender cualquier cosa?
**ED:** Ok. Si, podés vender muchas categorías de prendas, que podrás enterarte en nuestra web. El vendedor debe llenar un formulario indicando la cantidad de prendas de cada categoría que nos van a enviar para seleccionar. Ah! pero para poder completarlo, primero debe registrarse en nuestro sitio web con su email y contraseña o con su cuenta de Google, y debe completar sus datos (nombre completo, DNI, y teléfono). Es importante que nos aseguremos de que el teléfono sea real para poder contactarlo. Luego, deberíamos pedirle que indique su domicilio completo (por si tenemos que retirar sus prendas o entregarle su compra) y que nos indiquen un CBU o alias para realizar la transferencia bancaria cuando se venda su prenda. Volviendo a cómo vender, nos tienen que indicar la cantidad de cada categoría de prenda, una descripción de cada prenda a enviar (por ejemplo buzo rojo talle S) y opcionalmente una foto (de hasta 512kb), y, finalmente, la forma de envío: retirar en domicilio o llevarlo a un punto de recolección. Los puntos de recolección son distintas sucursales nuestras o comercios amigos que recolectan las bolsas de prendas. Tendremos muchos puntos en distintas ciudades del país, por ahora sólo 5 en Córdoba. Una vez elegida la [p. 2] forma de envío, deben confirmar el formulario de prendas a vender, y se enviará un mail al vendedor y a nosotros a modo de comprobante con el detalle de prendas. Es importante que sepan que sólo pueden enviar un mínimo de 5 prendas por cada vez que quieran vender.

**PO:** Clarísimo. ¿Cómo seleccionan las prendas? y ¿Cómo continúa el proceso?
**ED:** Primero, el Encargado de Logística se encargará de coordinar el retiro y el arribo de las bolsas con prendas para vender en nuestro Centro de Procesamiento, que es uno sólo aquí en Córdoba. Ahora sí, tenemos tres Analistas de Selección que se ocupan de revisar prenda por prenda para verificar que cumplen nuestras políticas de productos a vender. Ellos completarán la primera parte de una ficha básica del producto indicando categoría, marca, si está seleccionada o no. En caso de estar seleccionada, le debe asignar el estado (como nueva, nueva con etiqueta, segunda selección o segunda selección con etiqueta). Si es segunda selección, deben indicar un motivo para que el comprador se entere cuando mire el producto en el ecommerce, por ejemplo: "Tiene una pequeña mancha". Independientemente, de si está seleccionada o no, a las prendas se les pega una etiqueta autoadhesiva con un código QR que tiene un código de producto único y permite identificar a la prenda. Las prendas que no queden seleccionadas, son separadas para luego informarle el motivo de no selección y preguntarle al vendedor qué desea hacer: retirar o donarla.

Una vez seleccionadas las prendas, son procesadas por 4 Analistas de Publicación que identifican cada prenda escaneando su código QR con un lector de QR, visualizan los datos cargados por el Analista de Selección, se ocupan de tomar las fotos (máximo 5 fotos, y cada una con un peso hasta 1Mb) y de completar el resto de la ficha del producto para ser publicados en el ecommerce.

Cuando la ficha de todas las prendas recibidas de un vendedor son completadas, se genera la propuesta de venta y se notifica al vendedor por email que ya la tiene disponible en la plataforma. La propuesta detalla la fecha y cantidad de prendas, el listado de todas las prendas seleccionadas con su correspondiente nombre, categoría, estado, precio sugerido y la ganancia que obtendrá al venderse; y también el listado de todas las prendas que no quedaron seleccionadas. El vendedor debe ingresar a la plataforma y confirmar si desea vender todas las prendas seleccionadas, o no vender algunas o todas y, también, definir qué hacer con las prendas que quedaron no seleccionadas (si lo retira o dona). Cuando confirma, quedan las prendas seleccionadas listas para publicarse en el ecommerce, si hay prendas no seleccionadas y/o que decidió no vender, se le envía un email informando la donación o los pasos a seguir para retirarlos.

### Se pide [p. 3]
**1.** Identifique TODAS las clases de equivalencia necesarias para realizar las pruebas de la User Story cuya frase verbal es "Seleccionar prenda para publicar", que se encuentra en el template de parcial 2, utilizando el cuadro propuesto por la cátedra **(40 puntos)**.

Tarjeta provista (US "Seleccionar prenda para publicar", estimación **8**):
> **COMO** Analista de Selección **QUIERO** seleccionar las prendas que cumplan los criterios de selección **PARA** armar la propuesta de venta al vendedor
>
> **Criterios de Aceptación:**
> - Se debe elegir con qué solicitud de venta de prendas puntual se va a trabajar. Se tiene que mostrar el vendedor que envió las prendas.
> - Para cada prenda debe seleccionar su categoría, la marca a la que pertenece, la temporada de la prenda (Ej: Verano 2022) y si está seleccionada para la venta o no
> - En caso de ser seleccionada, debe seleccionar el estado de la prenda (Como nuevo, nuevo con etiqueta, segunda selección, segunda selección con etiqueta). Si es segunda selección, debe ingresar un motivo de como mucho 200 caracteres.
> - En caso de ser no seleccionada, debe ingresar un motivo de como mucho 200 caracteres.
> - Debe imprimirse una etiqueta autoadhesiva con un código QR cuyo código identifica al producto. Esto se hace para todas las prendas.
> - Debe enviarse un Email al vendedor con el detalle de la selección
>
> **Pruebas de usuario:**
> - Probar seleccionar una prenda completando categoría, marca, seleccionado (pasa)
> - Probar seleccionar una prenda completando categoría, marca, no seleccionado y motivo de no selección (pasa)
> - Probar seleccionar una prenda completando categoría, marca, no seleccionado y sin indicar un motivo de no selección (falla)
> - Probar seleccionar una prenda y la impresora no tiene papel de etiquetas (falla)

(Anotaciones en rosa sobre el primer criterio, probablemente del alumno: "vendedor" y "(cargar solicitud)" [lectura dudosa].)

**2.** [p. 4] Teniendo en cuenta la funcionalidad descripta en el apartado anterior defina 1 (un) caso de prueba relacionado al escenario: ***Selección de prendas exitoso con algunas prendas seleccionadas para vender y otras no.*** **(30 puntos)**

**3.** [p. 4] Teniendo en cuenta la funcionalidad descrita en el enunciado, el código que se da a continuación y aplicando los métodos de cobertura de Decisión y cobertura Sentencias, identifique la cantidad mínima de casos de prueba especificando los datos a ingresar y las precondiciones en caso de ser necesarias. **(30 puntos)**

```
1  validarSeleccionPrenda(Prenda p){
2    if (p.categoria != null && p.marca != null && p.temporada != null) {
3      if (p.seleccionadoParaVenta == True) {
4        if (p.estado == "Como nuevo" || (p.estado == "Segunda Seleccion" && p.motivoSegundaSeleccion != null)) {
5          return True;
6        } else {
7          print ("Ingrese un motivo de estado de prenda")
8        }
9      }
10     else {
11       if (p.motivoRechazo != null && p.motivoRechazo.length < 200) {
12         return True;
13       } else {
14         print ("Falta ingresar un motivo de rechazo de menos de 200 caracteres.")
15       }
16     }
17   } else {
18     print ("Faltan completar campos obligatorios.")
19   }
20   return False;
21 }
```
(El alumno marcó sobre el código las llaves/bloques con trazos azules y rojos y un "①" en la línea 2.)

## Resolución del alumno

### 1. Clases de equivalencia de entrada (1) [p. 5]
| Condición externa | N° | Clases de equivalencia válidas | N° | Clases de equivalencia inválidas |
|---|---|---|---|---|
| Solicitud de venta | 1 | Selecciono una solicitud de venta disponible | 2 | No se selecciona solicitud. |
| Categoría | 3 | Selecciono una categoría de venta disponible | 4 | No selecciono una categoría de venta |
| Temporada | 5 | Selecciono la temporada de la venta disponible | 6 | No selecciono la temporada de la venta |
| Selección de la prenda | 7 / 9 | Selecciono la opción de "seleccionado" (7) y "no seleccionado" (9) | 8 | No marco ninguna de las 2 opciones de selección |
| Estado de prenda | 9 | Selecciono el estado de la prenda seleccionada (como nuevo, nuevo con etiqueta, segunda selección, segunda selección con etiqueta) | 10 | No selecciona el estado |
| Motivo de segunda selección | 11 | Ingreso un motivo de menor o igual a 200 caracteres | 12 | Ingreso un motivo de mayor a 200 caracteres. |
| | | | 13 | No ingreso motivo |
| Motivo de no selección | 14 | Ingreso un motivo de selección de menor o igual a 200 caracteres | 15 | No ingreso motivo de no selección |
| | | | 16 | Ingreso motivo de más de 200 caracteres |
| Marca | 17 | Selecciono marca de la prenda | 18 | No selecciono marca. |

(Nota: el alumno usó dos veces el N° 9, para "no seleccionado" y para el estado válido.)

### 1. Clases de equivalencia de salida (1) [p. 6] y "Clases de equivalencia de salida, Parte 2" [p. 7]
| Condición externa | N° | Clases de equivalencia válidas | N° | Clases de equivalencia inválidas |
|---|---|---|---|---|
| Mostrar el vendedor de las prendas | 1 | El sistema muestra el vendedor con su nombre, apellido, dni, teléfono y email | 2 | Mensaje de error indicando que no se puede mostrar al vendedor de la solicitud. |
| Imprimir una etiqueta autoadhesiva para la prenda | 3 | El sistema imprime una etiqueta autoadhesiva con un código QR identificatorio para el producto. | 4 | Mensaje de error indicando que la impresora no tiene más papel de etiquetas |
| Email al vendedor | 5 | Email enviado al vendedor con detalle de selección | | |
| | | | 7 | Mensaje de error indicando que se debe seleccionar una solicitud. |
| | | | 8 | Mensaje de error indicando que se debe seleccionar una categoría. |
| | | | 9 | Mensaje de error indicando que se debe indicar si la prenda es seleccionada o no. |
| | | | 10 | Mensaje de error indicando que se debe seleccionar la temporada |
| | | | 11 | Mensaje de error indicando que se debe seleccionar el estado |
| | | | 12 [p. 7] | Mensaje de error indicando que se debe ingresar un motivo y este debe ser menor o igual a 200 caracteres. |
| | | | 13 [p. 7] | Mensaje de error indicando que se debe ingresar un motivo de no selección y este debe ser menor o igual a 200 caracteres. |
| | | | 14 [p. 7] | Mensaje de error indicando que se debe seleccionar la marca de la prenda |

(No hay clase N° 6. El resto de la tabla de la p. 7 está anulado con una diagonal.)

### 2. Caso de prueba [p. 8-9] (hoja 7)
Los datos personales de prueba (nombres, DNI, teléfono, email) se reemplazaron por marcadores.

| Prioridad | Nombre | Precondiciones | Pasos | Resultado esperado |
|---|---|---|---|---|
| Alta | Selección de prendas exitosa con algunas prendas seleccionadas y otras no | • El analista de selección "[nombre]" se encuentra registrado en el sistema y con la sesión iniciada.<br>• La solicitud de venta n° 3 de cantidad de prendas: 2, con una prenda de descripción "blusa morada" y categoría "invierno"; y otra prenda de descripción "blusa azul con botones" y categoría "invierno", con el vendedor de email [email], se encuentra registrada en el sistema.<br>• El vendedor [nombre], de DNI [dni], con número [teléfono] e email [email] se encuentra registrado.<br>• La impresora tiene papel.<br>• [p. 9] La categoría "invierno" se encuentra registrada en el sistema.<br>• La marca "Zara" se encuentra registrada en el sistema.<br>• La temporada "invierno 2022" se encuentra registrada en el sistema.<br>• Las opciones "seleccionado" e "no seleccionado" ya están registradas en el sistema. | 1) El analista de selección selecciona la opción "seleccionar prendas".<br>2) El analista de selección selecciona la solicitud de venta n° 3.<br>3) Para la prenda "blusa morada" el analista de selección selecciona la categoría "invierno", la marca "Zara" y la temporada "invierno 2022", indicando la opción de "seleccionado". Al ser seleccionado, selecciona el estado "como nuevo".<br>4) Para la prenda "blusa azul con botones" el analista de selección selecciona la categoría "invierno", la marca "Zara" y la temporada "invierno 2022", indicando que es una prenda "no seleccionado". Al ser no seleccionado ingresa el motivo "no está en buen estado".<br>5) El analista de selección selecciona la opción "imprimir etiquetas y enviar el mail al vendedor". | • El sistema muestra el vendedor [nombre], con el DNI [dni] y el número de teléfono [teléfono] y el email [email].<br>• El sistema imprime las 2 etiquetas "código = 1QMP3R" y "código = 1MP3[ilegible]".<br>• El sistema envía el email al vendedor [email] con el detalle: Prenda blusa morada seleccionada; Prenda blusa azul con botones no seleccionada porque no está en buen estado. |

### 3. Caja blanca [p. 10]
Precondición (para ambas) ⇒ La marca "Zara", la categoría "invierno" y la temporada "invierno 2022" están registradas en el sistema. El analista de selección "[nombre]" se encuentra registrado en el sistema.

**① Cobertura de decisión** — Casos de prueba: Cantidad = 5
| # | Datos |
|---|---|
| 1 | categoría = "invierno", marca = "Zara", temporada = "invierno 2022", el analista de selección selecciona la prenda, estado = "como nuevo". |
| 2 | categoría = null, marca = "null", temporada = null. |
| 3 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección selecciona la prenda, estado = "segunda selección", motivo = null |
| 4 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección no selecciona la prenda, motivo rechazo = null. |
| 5 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección no selecciona la prenda, motivo rechazo = "no está en buen estado". |

**② Cobertura de sentencia** — Casos de prueba: 5
| # | Datos |
|---|---|
| 1 | categoría = null, marca = null, temporada = null. |
| 2 | categoría = "invierno", marca = "Zara", temporada = "invierno 2022", el analista de selección selecciona la prenda, estado = "como nuevo". |
| 3 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección no selecciona la prenda, motivo de rechazo = null |
| 4 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección selecciona la prenda, estado = "segunda selección", motivo = null |
| 5 | categoría = "invierno", marca = "Zara", temporada = "invierno", el analista de selección no selecciona la prenda, motivo de rechazo = "no está en buen estado" |

## Correcciones del docente
- Puntajes al margen de cada consigna: 1 → **40** (de 40) [p. 3]; 2 → **28** (de 30) [p. 4]; 3 → **30** (de 30) [p. 4]. Junto a la firma del docente en el encabezado de la p. 1: "10 (diez)" [lectura probable].
- Consigna 1 [p. 5-7]: tildes (✓) en prácticamente todas las filas de clases de entrada y de salida. No hay observaciones escritas.
- Consigna 2 [p. 8]: tildes en el nombre, en cada precondición, en los pasos y en los resultados esperados. Única observación, al margen y con una flecha hacia la precondición de la solicitud de venta con "cantidad de prendas: 2": **"Mín 5"**. El enunciado exige un mínimo de 5 prendas por solicitud, y es la causa probable del descuento de 2 puntos.
- Consigna 3 [p. 10]: tildes en la precondición, en cada uno de los 5 casos de decisión y en los 5 de sentencia, incluida la cantidad "5". No hay observaciones.

## Lecciones para el examen
- Los datos de prueba deben respetar las reglas de negocio del dominio, aunque no estén en la tarjeta de la US: una solicitud con 2 prendas violaba el "mínimo de 5 prendas" y costó puntos ("Mín 5").
- Se aceptó el caso de prueba con datos concretos: precondiciones que dejan registradas todas las entidades que se usan (analista con sesión iniciada, solicitud, vendedor, categoría, marca, temporada, impresora con papel), pasos numerados y resultados esperados verificables (etiquetas, email con detalle).
- Clases de equivalencia con puntaje completo: se separaron las de entrada y las de salida (los mensajes de error como clases inválidas de salida), con numeración y una válida y una o más inválidas por condición (vacío / excede 200 caracteres).
- Caja blanca con puntaje completo: 5 casos para cobertura de decisión (V/F de cada if) y 5 para cobertura de sentencia (uno por cada return/print alcanzable), con una precondición común y datos explícitos por caso.

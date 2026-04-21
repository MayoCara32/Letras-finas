# Reglas de diseño de la app

## 1. Propósito visual

La app debe transmitir una sensación de:

- calma
- elegancia
- sobriedad
- limpieza
- lectura rápida
- sensibilidad literaria

La interfaz no debe sentirse como una red social ni como una app de frases motivacionales genérica. Debe parecer una mezcla entre una **app editorial**, una **biblioteca personal** y una **herramienta rápida de consulta**.

---

## 2. Principios de diseño

### 2.1. El texto es el protagonista
La frase mostrada en pantalla siempre debe ser el elemento principal.  
Todo lo demás debe existir para acompañarla, nunca para competir con ella.

### 2.2. Menos ruido, más intención
La app debe usar pocos elementos visuales por pantalla.  
Cada componente debe tener una función clara.

### 2.3. Rapidez sin agresividad
El usuario debe poder entrar, leer, copiar o guardar una frase y salir en pocos segundos, sin fricción, pero sin que la experiencia se sienta brusca o vacía.

### 2.4. Minimalismo editorial
La estética debe acercarse más al diseño de una página de libro, revista o ensayo breve que al de una app saturada de tarjetas, banners o widgets.

### 2.5. Claridad antes que decoración
Los adornos visuales deben ser mínimos.  
No usar recursos gráficos que resten legibilidad o profesionalismo.

---

## 3. Tono general de la interfaz

La app debe sentirse:

- silenciosa
- pulcra
- letrada
- íntima
- refinada
- contemporánea

No debe sentirse:

- juvenil en exceso
- estridente
- colorida de forma agresiva
- recargada
- lúdica tipo juego
- comercial tipo app de autoayuda masiva

---

## 4. Reglas de layout

### 4.1. Jerarquía visual
La jerarquía por defecto en la pantalla principal debe ser:

1. frase
2. autor y obra/fuente
3. emociones/filtros activos
4. acciones (copiar, guardar, descartar, compartir, ver autor, otra frase)

### 4.2. Espacio en blanco
Debe haber amplio uso de espacio negativo para dar aire al contenido.  
Nunca comprimir la frase entre demasiados botones o bloques.

### 4.3. Composición
Usar composición centrada o semi-centrada para la frase principal.  
Los controles deben vivir en una zona inferior o secundaria para no competir con el texto.

### 4.4. Ancho de lectura
El ancho del bloque de texto debe favorecer lectura cómoda.  
Evitar líneas demasiado largas o bloques visualmente pesados.

---

## 5. Tipografía

### 5.1. Sistema tipográfico
Usar una combinación de:

- **tipografía serif** para la frase principal
- **tipografía sans serif** para controles, navegación y metadatos

### 5.2. Frase principal
La frase debe verse elegante, legible y con presencia.  
Debe poder ir en cursiva cuando el estilo lo permita.

### 5.3. Metadata
El nombre del autor y la obra/fuente deben verse más contenidos que la frase, pero con suficiente presencia para no parecer información descartable.

### 5.4. Jerarquía tipográfica mínima
Definir al menos estos niveles:

- frase principal
- autor
- obra/fuente
- botones/acciones
- etiquetas/filtros
- texto auxiliar

### 5.5. Reglas tipográficas
- No usar demasiados pesos tipográficos al mismo tiempo.
- No usar mayúsculas sostenidas para bloques largos.
- No usar tracking exagerado.
- Priorizar legibilidad sobre efecto visual.

---

## 6. Color

### 6.1. Paleta base
La paleta debe ser sobria y editorial.  
Se recomiendan tonos como:

- blanco roto
- crema
- marfil
- gris cálido
- negro suave
- gris profundo
- beige tenue

### 6.2. Acentos
Los colores de acento deben ser mínimos y sutiles.  
Pueden usarse para representar emociones, pero nunca de forma saturada.

### 6.3. Reglas de color
- No usar colores neón.
- No usar contrastes agresivos.
- No usar demasiados colores al mismo tiempo.
- Mantener consistencia emocional y visual.

### 6.4. Emoción y color
Si se usan colores por emoción, deben ser discretos y sugerentes, no literales ni infantiles.

Ejemplo de enfoque:
- melancolía: gris azulado suave
- esperanza: verde muy tenue
- amor: vino apagado o rosado terroso
- introspección: gris cálido
- disciplina: azul sobrio
- nostalgia: beige antiguo

---

## 7. Componentes visuales

### 7.1. Tarjetas
Las tarjetas deben ser limpias, con bordes sutiles o incluso prescindibles.  
No abusar de sombras fuertes.

### 7.2. Botones
Los botones deben ser discretos, claros y secundarios frente a la frase.  
Pueden ser íconos con texto o texto simple según el contexto.

### 7.3. Chips de filtros
Los filtros emocionales o de autor/género deben verse ordenados, sobrios y fáciles de activar.  
No deben parecer etiquetas coloridas de red social.

### 7.4. Banco personal
La vista del banco personal debe parecer una biblioteca privada o archivo curado, no un feed social.

### 7.5. Bloques expandibles
Los textos largos deben mostrarse con una vista previa limpia y un control de expansión claro.

---

## 8. Iconografía

### 8.1. Estilo
Usar iconografía lineal, simple y consistente.

### 8.2. Regla
Los íconos deben apoyar la acción, no decorar la pantalla.

### 8.3. Evitar
- íconos caricaturescos
- íconos demasiado gruesos
- mezclas de estilos
- ilustraciones innecesarias

---

## 9. Interacción

### 9.1. Flujo principal
El flujo principal debe ser rápido y natural:

- abrir app
- ver frase del día
- copiar, guardar, descartar o compartir
- salir o generar otra frase

### 9.2. Microinteracciones
Las animaciones deben ser suaves, cortas y sutiles.  
Nunca deben ralentizar el uso.

### 9.3. Feedback
Cada acción debe dar una confirmación clara pero discreta.

Ejemplos:
- “Frase copiada”
- “Guardada en tu banco”
- “Se mostrará menos seguido”

### 9.4. Descartar
Descartar no debe sentirse como borrar violentamente, sino como bajar prioridad.

---

## 10. Contenido y presentación de texto

### 10.1. Formato de la frase
La frase debe mostrarse:

- entre comillas
- con peso visual alto
- preferentemente en cursiva si la fuente lo soporta bien

### 10.2. Formato de atribución
Debajo de la frase se debe mostrar:

- autor
- obra o fuente

Si no existe autor confirmado:
- mostrar `Autor desconocido`

### 10.3. Contenido largo
Los textos largos deben tener:

- preview controlado
- opción de expandir
- buena separación entre líneas
- margen suficiente

---

## 11. Navegación

### 11.1. Estructura mínima
La navegación debe ser corta y comprensible.  
Evitar menús profundos.

### 11.2. Secciones mínimas sugeridas
- inicio
- explorar / filtros
- banco personal
- autor o detalle de frase
- ajustes

### 11.3. Regla
Nunca obligar al usuario a pasar por demasiadas pantallas para realizar la acción principal.

---

## 12. Banco personal

### 12.1. Sensación
El banco personal debe sentirse como un archivo propio, íntimo y curado.

### 12.2. Organización
Debe permitir orden y lectura limpia.  
No debe parecer una lista caótica.

### 12.3. Frases manuales
Las frases escritas por el usuario deben integrarse visualmente con naturalidad al resto del banco.

---

## 13. Estados de interfaz

### 13.1. Estado vacío
Los estados vacíos deben ser elegantes, sobrios y útiles.  
No usar ilustraciones infantiles.

### 13.2. Estado sin resultados
Cuando no haya resultados por filtros, mostrar un mensaje breve y claro, por ejemplo:

> No encontramos frases con esta combinación.  
> Prueba con menos filtros o genera una nueva búsqueda.

### 13.3. Estado de carga
Usar loaders discretos, preferentemente minimalistas.

---

## 14. Accesibilidad

### 14.1. Legibilidad
Garantizar contraste suficiente entre fondo y texto.

### 14.2. Tamaño
Usar tamaños legibles sin forzar al usuario a hacer zoom.

### 14.3. Táctil
Los botones deben tener áreas táctiles cómodas.

### 14.4. Dependencia del color
No depender solo del color para comunicar estados o emociones.

---

## 15. Reglas de consistencia

- Mantener la misma lógica visual en toda la app.
- No introducir nuevos estilos arbitrarios pantalla por pantalla.
- La misma acción debe verse y comportarse igual en todos los contextos.
- Las emociones, filtros y acciones deben conservar coherencia de tono y diseño.

---

## 16. Lo que se debe evitar

### 16.1. Visualmente
- fondos con texturas pesadas
- gradientes excesivos
- sombras agresivas
- cards recargadas
- stickers o ilustraciones decorativas innecesarias
- pantallas saturadas de elementos

### 16.2. Tipográficamente
- muchas fuentes distintas
- demasiados tamaños sin sistema
- frases con bloques apretados
- abuso de negritas o colores

### 16.3. En experiencia
- popups constantes
- pasos extra innecesarios
- confirmaciones invasivas
- navegación profunda
- exceso de personalización en el MVP

---

## 17. Intención estética final

La app debe sentirse como:

- abrir una página bien diseñada de un libro contemporáneo
- consultar una biblioteca emocional privada
- encontrar una frase con rapidez y dignidad visual

No debe sentirse como:

- una app genérica de frases motivacionales
- una red social
- una app de memes o wallpapers
- una herramienta recargada de productividad

---

## 18. Resumen ejecutivo

La dirección de diseño de esta app debe ser **editorial, minimalista, sobria y centrada en el texto**.  
La frase es el corazón de la interfaz.  
La experiencia debe ser rápida pero no fría, elegante pero no pretenciosa, emocional pero no estridente.
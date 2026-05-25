# 🪙 Fibonacci Saver // Ahorro Progresivo Inteligente

¡Bienvenido a **Fibonacci Saver**! Una aplicación web interactiva diseñada para transformar las finanzas personales mediante la aplicación práctica de algoritmos y modelos matemáticos basados en la **Serie de Fibonacci** y la **Proporción Áurea**.

Este proyecto fue desarrollado bajo estrictas restricciones de ingeniería de software, enfocadas en la optimización de memoria y rendimiento computacional.

---

## 🚀 ¿Cómo funciona el reto de ahorro?

El ahorro lineal tradicional puede volverse insuficiente. Fibonacci Saver propone un reto de aceleración orgánica de capital:
* **Mecánica:** Cada semana el usuario deposita la suma de lo acumulado en las dos semanas anteriores, multiplicado por una base monetaria seleccionada.
* **Resultado:** Un crecimiento exponencial moderado al principio y sumamente retador al final, ideal para metas financieras de alto impacto a corto plazo.

---

## 🛠️ Características Técnicas y Restricciones Computacionales

Para cumplir con los estándares de evaluación de arquitectura de software, el core de la aplicación implementa:

1. **Gestión de Memoria Escalar Pura:** El algoritmo calcula toda la proyección utilizando exclusivamente **tres variables numéricas independientes (a, b, c)** y una variable acumuladora.
2. **Cero Arreglos/Vectores:** Se eliminó por completo el uso de arrays o vectores en memoria para almacenar la serie, resolviendo el problema mediante un ciclo iterativo `while` altamente eficiente de control de flujos.
3. **Manipulación Limpia del DOM:** Interacción nativa con la interfaz mediante `document.getElementById` y escucha de eventos asíncronos (`addEventListener`), separando la lógica del comportamiento HTML.

---

## 🎨 Arquitectura y Tecnologías Utilizadas

El proyecto está construido con tecnologías web nativas, garantizando ligereza y velocidad de carga:

* **HTML5:** Estructura semántica moderna optimizada para accesibilidad.
* **CSS3 Avanzado:** 
  * Diseño basado en **CSS Grid** y **Flexbox** responsivo.
  * Uso de **Variables CSS (Tokens de diseño)** para fácil personalización de paletas de colores.
  * Fondo inmersivo optimizado con efectos de capa (`linear-gradient`) sobre imagen/GIF.
* **JavaScript (Vanilla JS):** Motor lógico de cálculo de capital sin dependencias ni librerías externas.

---

## 📂 Estructura del Proyecto

```text
├── index.html          # Interfaz principal de la aplicación
├── css/
│   └── style.css       # Estilos globales, variables de color y layouts
├── js/
│   └── script.js       # Lógica matemática y control del DOM con getElementById

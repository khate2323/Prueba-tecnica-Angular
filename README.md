# 📌 Prueba Técnica Frontend - Angular

Este proyecto corresponde a la **prueba técnica para desarrollador frontend en Angular (IN-FR-21 V2)**.  
El objetivo es construir una aplicación web que gestione **Proyectos y Tareas**, evaluando habilidades en Angular tales como consumo de APIs, manejo de formularios reactivos, Lazy Loading, modularidad y servicios.

---

## 🚀 Objetivo del Proyecto

Desarrollar una aplicación con las siguientes funcionalidades:

1. **Autenticación (Login/Logout)**  
   - Simulación de login con almacenamiento de sesión en `LocalStorage`.  
   - Redirección a la vista principal tras autenticación.  
   - Botón de logout disponible tras iniciar sesión.  

2. **Lista de Proyectos**  
   - Visualización de proyectos consumidos desde la API pública:  
     👉 `https://jsonplaceholder.typicode.com/users`  
   - Cada proyecto incluye **ID, título y descripción**.  

3. **Vista de Tareas**  
   - Al seleccionar un proyecto, se muestran las tareas asociadas desde:  
     👉 `https://jsonplaceholder.typicode.com/todos`  
   - Cada tarea muestra **ID, título y estado (completada o no)**.  
   - Implementación de **Lazy Loading** para el módulo de tareas.  

4. **Gestión de Proyectos/Tareas (Crear y Editar)**  
   - Formularios **reactivos** con validaciones:  
     - Títulos obligatorios.  
     - Estado de tarea con checkbox.  
   - Formularios modulares y reutilizables.  

5. **Eliminar Proyectos/Tareas con Modales**  
   - Confirmación de eliminación mediante **modales** (Angular Material o PrimeNG).  

6. **Manejo de Errores HTTP**  
   - Servicio genérico para peticiones HTTP.  
   - Mensajes claros en la UI al ocurrir errores.  

7. **Protección de Rutas (Guards)**  
   - Solo usuarios autenticados pueden acceder a proyectos y tareas.  
   - Redirección al login para usuarios no autenticados.  

---

## 🛠️ Requisitos Técnicos

- **Angular 16+**
- Lazy Loading en módulos de proyectos y tareas.  
- Formularios 100% reactivos con validaciones personalizadas.  
- Servicios para consumo de APIs y manejo de errores.  
- Modularidad:  
  - Módulo de autenticación.  
  - Módulo de proyectos.  
  - Módulo de tareas.  
- Interfaz de usuario clara, amigable y con feedback al usuario.  

---

## 📂 Estructura Propuesta


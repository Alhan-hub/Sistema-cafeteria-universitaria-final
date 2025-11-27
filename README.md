# Sistema de Gestión de Pedidos de Cafetería Universitaria ☕📋 
Descripción del Proyecto
El proyecto consiste en el desarrollo de una aplicación web distribuida para la gestión digital de pedidos en una cafetería universitaria. Sustituye los registros manuales por un sistema automatizado que mejora la atención al cliente, el control de inventario y la trazabilidad de las órdenes.
El sistema implementa una arquitectura de proyectos separados:
Backend: Una API RESTful robusta desarrollada con Spring Boot.
Frontend: Un cliente Web ligero (HTML/CSS/JS) que consume los servicios mediante peticiones HTTP asíncronas.
# 🎯 Objetivo General
Implementar una solución de software completa que integre un cliente Web moderno con un backend RESTful, aplicando buenas prácticas de desarrollo, principios de separación de capas, control de versiones y documentación de API.🚀 
# Alcance
El sistema permite:
Gestión de Datos: Registrar clientes, productos y pedidos en una base de datos MySQL.
Interfaz de Usuario: Crear y consultar pedidos desde una interfaz Web intuitiva.
Servicios Web: Exponer endpoints RESTful para la gestión completa del negocio.
Documentación: API documentada automáticamente mediante Swagger/OpenAPI.
# 🏗️ Arquitectura del Sistema
El proyecto sigue una arquitectura multicapa y distribuida, garantizando la separación de responsabilidades:
Frontend (Presentación): Interfaz web que permite a los usuarios interactuar con el sistema. Consume la API mediante fetch. HTML5, CSS3, JavaScript.
Backend (Controladores): Gestionan las peticiones REST (GET, POST, DELETE), actuando como punto de entrada y validación. Spring Boot (Web).
Lógica de Negocio: Contiene las reglas de negocio (validación de stock, creación de pedidos) en la capa de Servicios. Spring Boot (Service).
Persistencia: Define las entidades del dominio y su mapeo con la base de datos. JPA / Hibernate / MySQL
# ✅ Beneficios del Proyecto
Desacoplamiento total: El frontend y el backend son proyectos independientes.
Comunicación estándar: Uso de servicios REST y JSON.
Escalabilidad: Fácil mantenimiento y posibilidad de cambiar el frontend sin afectar la lógica de negocio.
Experiencia de Usuario: Interfaz web rápida y reactiva.
# 📊 1. Diagrama Entidad-Relación
Este diagrama representa las tablas en la base de datos cafeteria_db y cómo se conectan.
Entidades y Atributos:
CLIENTE: documento (PK), nombre.
PRODUCTO: id (PK), nombre, precio, stock.
PEDIDO: id (PK), cantidad, fechaPedido, estado.
Claves Foráneas: cliente_documento (FK a CLIENTE), producto_id (FK a PRODUCTO).
Relaciones:Un Cliente puede realizar muchos Pedidos (1:N).
Un Producto puede estar en muchos Pedidos (1:N).

<img width="1024" height="559" alt="image" src="https://github.com/user-attachments/assets/25880402-8f47-4eee-83b8-3eb185629603" />


🧑‍💻 AutorAlhan Rendon








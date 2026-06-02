# AUDITORIA TECNICA DEL PROYECTO GABY'S BAGELS

Fecha de auditoria: 2026-05-27  
Alcance: frontend React actual, configuracion Firebase existente y preparacion para integracion de Backend (Cloud Functions) + BBDD (Cloud Firestore).

## 1) ARQUITECTURA Y TECH STACK

### 1.1 Empaquetador y framework
- Empaquetador detectado: **Vite**.
- Framework UI: **React** con TypeScript.
- Evidencia:
  - `package.json` scripts: `dev: vite`, `build: vite build`, `preview: vite preview`.
  - `@vitejs/plugin-react` presente en dependencias de desarrollo.
  - Existe `vite.config.ts`.

### 1.2 Versiones clave identificadas
- React: `^18.2.0`
- React DOM: `^18.2.0`
- TypeScript: `^5.9.3`
- Tailwind CSS: `^4.1.5`
- Plugin Tailwind para Vite: `@tailwindcss/vite ^4.1.5`
- Firebase SDK (cliente): **no instalado** (`firebase` no aparece en `package.json`).

### 1.3 Mapa simplificado de estructura actual (`/src`)
```text
src/
  App.tsx
  main.tsx
  index.css
  assets/
  context/
    UserContext.tsx
  routes/
    clientRoutes.tsx
    adminRoutes.tsx
  componentes/
    Layout/
      Nav/
      Footer/
      Buttons/
      layoutWrapper.tsx
  pages/
    Index.tsx
    Home/
      Home.tsx
      Section/
    Register/
      Register.tsx
      Section/
    Legal/
      TablaAlergenos.tsx
      CondicionesEnvioVenta.tsx
      PoliticaPrivacidadLegal.tsx
      PoliticaPrivacidadCookies.tsx
      FAQ.tsx
```

Observacion: existe un bloque administrativo fuera de `/src` en `panel/admin/*`, pero acoplado al frontend mediante rutas.

---

## 2) CONFIGURACIONES DE ENTORNO Y FIREBASE

### 2.1 Estado de `.env`, `.env.local` y similares
- No se detectaron archivos `.env*` en la raiz del proyecto.
- El frontend consume `import.meta.env.VITE_API_BASE_URL` en:
  - `src/pages/Register/Section/Login.tsx`
  - `src/pages/Register/Section/NuevaContraseña.tsx`
  - `panel/admin/form/nuevoCliente.tsx`

#### Riesgos detectados
- Sin `.env` versionado ni plantilla `.env.example`, el entorno queda fragil y propenso a configuraciones manuales incorrectas.
- `NuevaContraseña.tsx` define fallback hardcodeado a URL remota (`https://am3c-backend.onrender.com`) cuando falta `VITE_API_BASE_URL`; esto puede causar llamadas no deseadas en despliegues.
- Recordatorio de seguridad: en Vite, variables `VITE_*` son publicas por definicion y no deben contener secretos.

### 2.2 Estado de `firebase.json` y `.firebaserc`
- `.firebaserc` existe y define:
  - `default`: `gabysbagels-f8a64`
  - `production`: `gaby-s-bagels`
- `firebase.json` (hosting):
  - `"public": "dist"`
  - rewrite SPA `** -> /index.html`

#### Coherencia hosting vs build
- **Correcto**: Vite compila a `dist`, por tanto `firebase.json` esta alineado con el compilador.

---

## 3) ANALISIS DE COMPONENTES Y FLUJOS DE DATOS

### 3.1 Vistas y secciones actuales

#### Rutas cliente
- `/` -> splash (`src/pages/Index.tsx`)
- `/home` -> landing principal (`src/pages/Home/Home.tsx`)
- `/register` -> acceso/login (`src/pages/Register/Register.tsx`)
- `/nueva-contraseña`
- legales: `/alergenos`, `/condiciones-envio-venta`, `/privacidad-legal`, `/cookies`, `/faq`

#### Rutas admin
- `/admin/*` (ruteo en `src/routes/adminRoutes.tsx`)
- componentes admin en `panel/admin/*`

### 3.2 Componentes interactivos detectados
- Navbar responsive con menu hamburguesa: `src/componentes/Layout/Nav/NavTab.tsx`
- Splash con temporizador y redireccion: `src/pages/Index.tsx`
- Slider/hero con imagenes: `src/pages/Home/Section/HeaderHome.tsx`
- Formulario login: `src/pages/Register/Section/Login.tsx`
- Formulario nueva contraseña con validaciones: `src/pages/Register/Section/NuevaContraseña.tsx`
- Modal de alta de cliente (admin): `panel/admin/form/nuevoCliente.tsx`
- Botones CTA a plataformas externas y mapa: secciones Home (`Encuentranos`, `LlevaloAcasa`)

No se detecto carrito de compra funcional en el frontend actual.

### 3.3 Datos hardcodeados que deben migrarse a Firestore

#### Contenido comercial/editorial
- Titulares, subtitulos, claims de marca y textos de secciones Home:
  - `HeaderHome.tsx`
  - `NuestraEsencia1.tsx`, `NuestraEsencia2.tsx`
  - `LaExperiencia1.tsx`, `LaExperiencia2.tsx`
  - `LlevaloAcasa.tsx`

#### Navegacion y enlaces
- Menu principal hardcodeado (`menuItems`) en `NavTab.tsx`.
- URLs de RRSS hardcodeadas (ej. Instagram).
- Enlaces a delivery (Glovo/Uber/JustEat) hardcodeados.

#### Datos operativos y contacto
- Direccion, horarios, telefonos y enlaces de contacto en Footer y secciones de ubicacion:
  - `src/componentes/Layout/Footer/Footer.tsx`
  - `src/pages/Home/Section/Encuentranos.tsx`

#### Legal/compliance
- Contenido legal completo escrito en codigo:
  - `src/pages/Legal/*.tsx`

#### Media/config visual
- Listas de imagenes, logos y rutas de assets en componentes (splash/nav/hero/footer).

### 3.4 Inconsistencias funcionales observadas
- `NavTab.tsx` redirige a `/login`, pero la ruta publica declarada es `/register`.
- Posible desalineacion de UX al navegar desde icono usuario.

---

## 4) AUDITORIA DE SEGURIDAD FRONTEND (PRE-BACKEND)

## 4.1 Dependencias y superficie de riesgo

Dependencias presentes orientadas a backend dentro del frontend:
- `express`
- `mongoose`
- `jsonwebtoken`
- `cors`
- `dotenv`

Riesgo:
- Aumentan superficie de ataque/deuda si no se usan en cliente.
- Incrementan peso y complejidad del arbol de dependencias.

Recomendacion:
- Eliminar del frontend y moverlas al proyecto de Functions/backend si son necesarias alli.

Nota operativa:
- No fue posible ejecutar auditoria automatica `npm audit` desde este entorno debido a un error de parseo de PowerShell relacionado con la ruta local. Se recomienda ejecutar localmente:
  - `npm audit --package-lock-only --omit=dev`
  - `npm audit fix` (si procede y tras validar impacto)

### 4.2 Autenticacion, estado y control de acceso
- Token y usuario se guardan en `localStorage` (`Login.tsx`):
  - Vulnerable a robo de sesion ante XSS.
- Control de ruta admin (`panel/admin/privateAdmin.tsx`) basado en objeto `user` de `localStorage`:
  - Puede manipularse en cliente.
  - No es control de acceso real; solo ocultacion de UI.

Recomendacion:
- Migrar autenticacion a Firebase Auth con ID tokens verificados en backend.
- Validar roles/claims en Cloud Functions y Security Rules, no en cliente.

### 4.3 Validacion de formularios
- Login:
  - Usa validacion HTML basica (`required`, tipo email).
  - No hay sanitizacion robusta del lado cliente (ni debe confiarse en ella).
- Nueva contraseña:
  - Buenas reglas de complejidad por regex.
  - Falta reforzar con validacion backend obligatoria.
- Alta de cliente:
  - Recoge PII (correo, telefono, fecha nacimiento).
  - Sin validaciones estrictas de formato/normalizacion antes de enviar.

### 4.4 Exposicion de informacion y logging
- Se registran payloads y respuestas de login en consola (`console.log` de debug).
- En produccion esto puede exponer trazas sensibles.

Recomendacion:
- Introducir logger por entorno y eliminar logs sensibles en build productivo.

---

## 5) PROPUESTA TACTICA PARA BACKEND (CLOUD FUNCTIONS) Y BBDD (FIRESTORE)

## 5.1 Modelo sugerido de Firestore (inicial y escalable)

### Colecciones principales

1. `settings`
- Documento `branding`:
  - nombreMarca, logos, colores, textos hero, claims.
- Documento `contacto`:
  - telefono, email, direccion, geo, horarios.
- Documento `rrss`:
  - instagram, tiktok, etc.

2. `home_sections`
- Documentos por bloque:
  - `nuestra_esencia_1`
  - `nuestra_esencia_2`
  - `la_experiencia_1`
  - `la_experiencia_2`
  - `llevalo_a_casa`
  - `encuentranos`
- Campos: titulo, subtitulo, descripcion, media[], ctas[].

3. `navigation`
- Documento `main_nav`:
  - items: [{label, href, order, enabled}]

4. `legal_pages`
- Documentos:
  - `alergenos`
  - `condiciones_envio_venta`
  - `privacidad_legal`
  - `cookies`
  - `faq`
- Campos: version, contenidoMarkdown/HTML, updatedAt, published.

5. `users`
- Documento por UID de Firebase Auth:
  - profile: nombre, apellidos, telefono, birthDate
  - role (customer/admin/superadmin/tecnico)
  - consentimientos
  - createdAt, updatedAt

6. `catalog`
- `products` (subcoleccion o coleccion principal segun volumen):
  - nombre, descripcion, precio, imagenes, ingredientes, alergenos, disponible, categoria, order.

7. `orders`
- Documento por pedido:
  - userId, items[], totales, estado, canal (web/delivery), direccion, timestamps.
- Subcoleccion opcional `events` para tracking de estado.

8. `testimonials` (opcional)
- nombreVisible, texto, rating, publicado.

### Indices y decisiones iniciales
- Indices para consultas por `disponible`, `categoria`, `estado`, `createdAt`.
- Campos de control: `createdAt`, `updatedAt`, `createdBy`, `updatedBy`.
- Versionado de contenido legal y editorial para rollback.

## 5.2 Logica critica que debe ir en Cloud Functions (no cliente)

1. **Autenticacion y autorizacion**
- Asignacion/verificacion de roles (custom claims).
- Middleware de autorizacion para operaciones admin.

2. **Gestion de usuarios**
- Alta segura de usuarios admin/cliente.
- Forzar politicas de password y primer acceso.

3. **Pedidos y calculos**
- Calculo de totales, impuestos, descuentos, gastos envio.
- Validacion server-side de precios (nunca confiar en precio enviado por cliente).

4. **Inventario y disponibilidad**
- Bloqueo/actualizacion atomica de stock.
- Reglas de disponibilidad por horario/sede.

5. **Contenido CMS**
- CRUD protegido para editar Home, nav, legales y contacto.
- Publicacion por estado (draft/published).

6. **Auditoria y cumplimiento**
- Trazabilidad de operaciones sensibles (admin).
- Normalizacion y minimizacion de PII.
- Integracion de consentimientos y fecha de aceptacion legal.

7. **Integraciones externas**
- Webhooks de pasarela de pago / delivery.
- Notificaciones (email/push) disparadas por eventos.

## 5.3 Reglas de seguridad Firestore (lineamientos)
- Lectura publica solo para contenido marketing publicado (`home_sections`, parte de `settings`, `legal_pages`).
- Escritura restringida a roles admin/superadmin.
- Datos de usuario: cada usuario solo lee/escribe su perfil (excepto admin autorizado).
- Pedidos: lectura/escritura por propietario + staff autorizado, con validaciones de estado por backend.

---

## 6) PRIORIZACION DE IMPLEMENTACION (RECOMENDADA)

### Fase 1 (fundacional)
- Crear proyecto Firebase (Auth + Firestore + Hosting + Functions).
- Definir esquemas iniciales (`settings`, `home_sections`, `navigation`, `legal_pages`).
- Migrar hardcodes criticos de Home/Nav/Footer a Firestore.

### Fase 2 (seguridad y acceso)
- Migrar login a Firebase Auth.
- Eliminar control de rol basado en `localStorage`.
- Implementar claims y guardas reales desde backend + rules.

### Fase 3 (operacion de negocio)
- Implementar `catalog` y `orders`.
- Mover toda logica de precios/pedidos a Functions.
- Crear panel admin conectado a colecciones reales.

### Fase 4 (endurecimiento)
- Limpiar dependencias de backend en frontend.
- Eliminar logs sensibles y fallbacks inseguros.
- Añadir monitoreo, alertas y pruebas de seguridad.

---

## 7) CONCLUSION EJECUTIVA

El proyecto actual esta bien posicionado como base visual (landing + rutas legales + flujo inicial de autenticacion), pero aun no esta desacoplado para una operacion segura orientada a backend.  
La prioridad inmediata es extraer contenido hardcodeado a Firestore, centralizar autorizacion/autenticacion en Firebase Auth + Cloud Functions, y mover toda logica sensible (roles, usuarios, pedidos, precios, inventario) fuera del cliente React.

# Club Social

En la web se podrán ver las últimas novedades y actividades planificadas, las clases que se dictan con sus horarios

### Manejo de usuarios
Se deja de lado por el momento por temas de tiempo.

### Carga de:
- Actividades  
- Clases  
- Espacios comunes  

### Actualización de:
- Actividades   
- Clases  
- Espacios comunes  

### Obtencion de:
- Actividades   
- Clases  
- Espacios comunes  
- Actividades por espacio comun

### Borrado de:
- Actividades  
- Clases  
- Espacios comunes

## Servicios expuestos
🟢 Actividades
| Método   | Endpoint              | Descripción                                 |
| -------- | --------------------- | ------------------------------------------- |
| `GET`    | `/api/activities`     | Obtiene todas las actividades.              |
| `GET`    | `/api/activities/:id` | Obtiene una actividad específica por su ID. |
| `POST`   | `/api/activities`     | Crea una nueva actividad.                   |
| `PUT`    | `/api/activities`     | Actualiza una actividad existente.          |
| `DELETE` | `/api/activities/:id` | Elimina una actividad por su ID.            |

Ejemplo de creación (POST /api/activities):
```
{
  "name": "Mesa chica",
  "shift": "morning",
  "start": "2025-11-23T09:00:00Z",
  "end": "2025-11-03T12:00:00Z",
  "idSpace": "cmo_9fbb8e",
  "specialClass": false
}
```

Ejemplo de actualización (PUT /api/activities):
```
{
  "id": "cls_9d81ce",
  "name": "Mesa chica 2",
  "shift": "morning",
  "start": "2025-11-23T09:00:00Z",
  "end": "2025-11-03T12:00:00Z",
  "idSpace": "cmo_9fbb8e",
  "specialClass": true
}
```


🟣 Clases
| Método   | Endpoint           | Descripción                             |
| -------- | ------------------ | --------------------------------------- |
| `GET`    | `/api/classes`     | Obtiene todas las clases disponibles.   |
| `GET`    | `/api/classes/:id` | Obtiene una clase específica por su ID. |
| `POST`   | `/api/classes`     | Crea una nueva clase.                   |
| `PUT`    | `/api/classes`     | Actualiza una clase existente.          |
| `DELETE` | `/api/classes/:id` | Elimina una clase por su ID.            |

Ejemplo de creación (POST /api/classes):
```
{
  "name": "Yoga",
  "shift": "afternoon",
  "day": "Monday",
  "time": "22:00 - 23:30",
  "capacity": 35,
  "idSpace": "cmo_9fbb8e",
  "availableSpots": 2
}
```

Ejemplo de actualización (PUT /api/classes):
```
{
  "id": "cls_8ee300",
  "name": "Yoga nivel 3",
  "shift": "afternoon",
  "day": "Monday",
  "time": "22:00 - 23:30",
  "capacity": 35,
  "idSpace": "cmo_9fbb8e",
  "availableSpots": 2
}
```

🟠 Espacios comunes
|Método|                  Endpoint                    | Descripción       |
| ----| ---------------------------------------------|--------------------|
|`GET`| `/api/common-spaces`                         | Obtiene espacios comunes.|
|`GET`| `/api/common-spaces/:commonSpaceId/activities`| Obtiene todas las actividades asociadas a un espacio común específico.|


### Como correr el proyecto en tu maquina:
> Requerimientos:
Tener Node.js descargado en tu maquina.
Version de Node.js usada: v22.20.0

>Para correr tu proyecto primero ejecuta en la consola:  
npm install

>Para correr el proyecto:
npm run dev

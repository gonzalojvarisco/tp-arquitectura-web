export const classes = [
    {
      id: "cls_9f2b7a",
      name: "Yoga",
      shift: "afternoon",
      day: "Monday",
      time: "18:00 - 19:00",
      capacity: 30,
      idSpace: "cmo_9fbb8e",
      availableSpots: 4
    },
    {
      id: "cls_9f2b7b",
      name: "Pilates",
      shift: "morning",
      day: "Tuesday",
      time: "09:00 - 10:00",
      capacity: 25,
      idSpace: "cmo_9fbb8e",
      availableSpots: 10
    },
    {
      id: "cls_9f2b7c",
      name: "Spinning",
      shift: "evening",
      day: "Wednesday",
      time: "20:00 - 21:00",
      capacity: 20,
      idSpace: "cmo_9f2j2e",
      availableSpots: 2
    },
    {
      id: "cls_9f2b7d",
      name: "Zumba",
      shift: "afternoon",
      day: "Thursday",
      time: "17:30 - 18:30",
      capacity: 40,
      idSpace: "cmo_9f2b8e",
      availableSpots: 12
    },
    {
      id: "cls_9f2b7e",
      name: "Crossfit",
      shift: "morning",
      day: "Friday",
      time: "08:00 - 09:00",
      capacity: 15,
      idSpace: "cmo_9f2b9a",
      availableSpots: 0
    }
  ]

export const activities = [
    {
      id: "cls_9f2b8a",
      name: "Encuentro regional",
      shift: "afternoon",
      start: "2025-11-03T18:00:00Z",
      end: "2025-11-03T21:00:00Z",
      idSpace: "cmo_9f2b9a",
      specialClass: true,
      idClass: "cls_9f2b7a"
    },
    {
      id: "cls_9f2b8b",
      name: "Mesa directiva",
      shift: "morning",
      start: "2025-11-23T09:00:00Z",
      end: "2025-11-03T12:00:00Z",
      idSpace: "cmo_9fbb8e",
      specialClass: false,
    },
    {
      id: "cls_9f2b8c",
      name: "Colecta anual",
      shift: "evening",
      start: "2025-11-08T14:00:00Z",
      end: "2025-11-08T16:00:00Z",
      idSpace: "cmo_9f2j2e",
      specialClass: false,
    },
    {
      id: "cls_1037e0",
      name: "Propuestas socios",
      shift: "afternoon",
      start: "2025-11-13T17:00:00Z",
      end: "2025-11-13T19:00:00Z",
      idSpace: "cmo_9f2b8e",
      specialClass: true,
      idClass: "cls_9f2b7d"
    },
    {
      id: "cls_9f2b8e",
      name: "Cooperativa",
      shift: "morning",
      start: "2025-11-21T10:00:00Z",
      end: "2025-11-21T12:00:00Z",
      idSpace: "cmo_9f2b9a",
      specialClass: false,
    }
  ]

  export const commonSpaces = [
      {
        id: "cmo_9f2b8e",
        room: "A",
        description: "Sala grande",
      },
      {
        id: "cmo_9fbb8e",
        room: "B",
        description: "Sala entrada",
      },
      {
        id: "cmo_9f2j2e",
        room: "C",
        description: "Salon",
      },
      {
        id: "cmo_9f2b9a",
        room: "D",
        description: "Sala media",
      },
  ]

  export const users = [
    {
      id: "cmo_1239j",
      name: "Gonzalo",
      lastName: "Varisco",
      registrationDate: "2023-11-21T10:00:00Z"
    }
  ]

  export const usersPerCourse = [
    {
      idCurso: "cls_9f2b7a",
      idUser: "cmo_1239j"
    }
  ]
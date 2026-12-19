// Estructura de módulos. Secciones y nº de preguntas de examen según
// "Matriz_correlacion_Part66.pdf" (EASA Part-66, B1.1 — Módulo 6: 80 preguntas).
// M2 (Física): apartados según el manual M02 EFAV; examen de 32 preguntas y 40 min (reparto por apartado orientativo).
window.QBANK = window.QBANK || {};

window.MODULES = [
  {
    id: "M2",
    code: "M2",
    title: "Física",
    subtitle: "Physics",
    color: "#0ea5a4",
    examQuestions: 32,
    examMinutes: 40,
    available: true,
    sections: [
      { id: "2.1", title: "La materia", icon: "atom", subs: [
        { id: "2.1", title: "La materia", level: 2, exam: 2 }
      ]},
      { id: "2.2", title: "Mecánica", icon: "mech", subs: [
        { id: "2.2.1", title: "Estática", level: 2, exam: 4 },
        { id: "2.2.2", title: "Cinética", level: 2, exam: 3 },
        { id: "2.2.3", title: "Dinámica", level: 2, exam: 3 },
        { id: "2.2.4", title: "Dinámica de fluidos", level: 2, exam: 3 }
      ]},
      { id: "2.3", title: "Termodinámica", icon: "thermo", subs: [
        { id: "2.3a", title: "Temperatura, calor y su transmisión", level: 2, exam: 3 },
        { id: "2.3b", title: "Leyes de la termodinámica y gases", level: 2, exam: 3 },
        { id: "2.3c", title: "Ciclos, motores y cambios de estado", level: 2, exam: 2 }
      ]},
      { id: "2.4", title: "Óptica (luz)", icon: "optics", subs: [
        { id: "2.4a", title: "Luz, reflexión, refracción y lentes", level: 2, exam: 3 },
        { id: "2.4b", title: "Fibra óptica", level: 2, exam: 1 }
      ]},
      { id: "2.5", title: "Movimiento ondulatorio y sonido", icon: "wave", subs: [
        { id: "2.5a", title: "Movimiento ondulatorio", level: 2, exam: 3 },
        { id: "2.5b", title: "Sonido", level: 2, exam: 2 }
      ]}
    ]
  },
  {
    id: "M6",
    code: "M6",
    title: "Materiales y equipos",
    subtitle: "Materials and Hardware",
    color: "#5b5bf0",
    examQuestions: 80,
    examMinutes: 100,
    available: true,
    sections: [
      { id: "6.1", title: "Materiales férreos", icon: "ferrous", subs: [
        { id: "6.1a", title: "Aceros aleados", level: 2, exam: 3 },
        { id: "6.1b", title: "Ensayos de materiales férreos", level: 1, exam: 2 },
        { id: "6.1c", title: "Reparación e inspección (férreos)", level: 2, exam: 2 }
      ]},
      { id: "6.2", title: "Materiales no férreos", icon: "nonferrous", subs: [
        { id: "6.2a", title: "Características y aleaciones", level: 2, exam: 4 },
        { id: "6.2b", title: "Ensayos de materiales no férreos", level: 1, exam: 3 },
        { id: "6.2c", title: "Reparación e inspección (no férreos)", level: 2, exam: 2 }
      ]},
      { id: "6.3", title: "Composites y no metálicos", icon: "composite", subs: [
        { id: "6.3.1a", title: "Características (composites, sellantes, adhesivos)", level: 2, exam: 4 },
        { id: "6.3.1b", title: "Detección de defectos", level: 2, exam: 4 },
        { id: "6.3.1c", title: "Reparaciones en composites", level: 2, exam: 2 },
        { id: "6.3.2", title: "Estructuras de madera", level: 1, exam: 4 },
        { id: "6.3.3", title: "Entelado", level: 1, exam: 4 }
      ]},
      { id: "6.4", title: "Corrosión", icon: "corrosion", subs: [
        { id: "6.4a", title: "Fundamentos químicos", level: 1, exam: 3 },
        { id: "6.4b", title: "Tipos de corrosión", level: 3, exam: 5 }
      ]},
      { id: "6.5", title: "Elementos de fijación", icon: "fastener", subs: [
        { id: "6.5.1", title: "Roscas", level: 2, exam: 4 },
        { id: "6.5.2", title: "Pernos, espárragos y tornillos", level: 2, exam: 6 },
        { id: "6.5.3", title: "Dispositivos de bloqueo", level: 2, exam: 2 },
        { id: "6.5.4", title: "Remaches", level: 2, exam: 3 }
      ]},
      { id: "6.6", title: "Tuberías y racores", icon: "pipe", subs: [
        { id: "6.6a", title: "Identificación y tipos", level: 2, exam: 1 },
        { id: "6.6b", title: "Racores estándar", level: 2, exam: 2 }
      ]},
      { id: "6.7", title: "Resortes", icon: "spring", subs: [
        { id: "6.7", title: "Resortes", level: 2, exam: 1 }
      ]},
      { id: "6.8", title: "Cojinetes", icon: "bearing", subs: [
        { id: "6.8", title: "Cojinetes", level: 2, exam: 4 }
      ]},
      { id: "6.9", title: "Transmisiones", icon: "gears", subs: [
        { id: "6.9", title: "Transmisiones", level: 2, exam: 4 }
      ]},
      { id: "6.10", title: "Cables de mando", icon: "cable", subs: [
        { id: "6.10", title: "Cables de mando", level: 2, exam: 5 }
      ]},
      { id: "6.11", title: "Cables eléctricos y conectores", icon: "electric", subs: [
        { id: "6.11", title: "Cables eléctricos y conectores", level: 2, exam: 6 }
      ]}
    ]
  },
  { id: "M7A", code: "M7", title: "Prácticas de mantenimiento", available: false, color: "#a78bfa" },
  { id: "M8", code: "M8", title: "Aerodinámica básica", available: false, color: "#f59e0b" },
  { id: "M9A", code: "M9", title: "Factores humanos", available: false, color: "#ef4444" }
];

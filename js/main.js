// Datos personales y profesionales

const nombre = "Alan Andrés Camacho Delgado";
const rol = "Estudiante de desarrollo de software";
const ciudad = "Medellín";
let aniosPractica = 0;
let disponible = true;
const correo = "micorreo@ejemplo.com";
const github = "https://github.com/miusuario";
const frase = "Cada día es una oportunidad para aprender";
let sitioWeb = null;

// Tabla de datos y sus tipos

console.table([
    { dato: "Nombre", valor: nombre, tipo: typeof nombre },
    { dato: "Rol", valor: rol, tipo: typeof rol },
    { dato: "Ciudad", valor: ciudad, tipo: typeof ciudad },
    { dato: "Años de práctica", valor: aniosPractica, tipo: typeof aniosPractica },
    { dato: "Disponible", valor: disponible, tipo: typeof disponible },
    { dato: "Correo", valor: correo, tipo: typeof correo },
    { dato: "GitHub", valor: github, tipo: typeof github },
    { dato: "Frase", valor: frase, tipo: typeof frase },
    { dato: "Sitio web", valor: sitioWeb, tipo: typeof sitioWeb }
]);

// Tarjeta de presentación

const tarjeta = `
=================================
     MI PERFIL PROFESIONAL
=================================

Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de práctica: ${aniosPractica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Frase: ${frase}
Sitio web: ${sitioWeb}

=================================
`;

console.log(tarjeta);
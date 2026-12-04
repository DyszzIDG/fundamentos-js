const obtenerUsuarios = async () => {
    try {
        console.log("1. Solicitando datos a la API pública...");
        
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
        const usuarios = await respuesta.json(); // 'usuarios' es un Array de objetos
        
        console.log("2. Datos recibidos exitosamente!\n");

        // A) FILTER: Filtrar usuarios con sitio .org O .net
        const usuariosFiltrados = usuarios.filter(usuario => {
            const esOrg = usuario.website.endsWith('.org');
            const esNet = usuario.website.endsWith('.net');
            return esOrg || esNet; // Devuelve true si cumple cualquiera de las dos
        });

        console.log("--- USUARIOS FILTRADOS (.org o .net) ---");
        console.log(usuariosFiltrados);

        // B) MAP: Extraer solo los nombres formateados
        const nombres = usuariosFiltrados.map(usuario => {
            return `Usuario: ${usuario.name} | Web: ${usuario.website}`;
        });

        console.log("\n--- LISTA FINAL DE NOMBRES ---");
        console.log(nombres);

    } catch (error) {
        console.error("❌ Hubo un error al consultar la API:", error);
    }
};

obtenerUsuarios();
const { inspecterRepertoire } = require('./inspection');  // ← Destructuring

async function test() {
    try {
        const r = await inspecterRepertoire("/home/maryan/Documents/coursNodejs");
        console.log(JSON.stringify(r, null, 2));  // Pretty print
    } catch (error) {
        console.error("Erreur:", error.message);
    }
}

test();
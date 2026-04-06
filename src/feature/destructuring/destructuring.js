const person = {
    name: 'Juan felipe ',
    age: 25,
    city: 'medellin',
    profession: 'Desarrollador'
};


document.getElementById("codigoObjeto").innerText = JSON.stringify(person, null, 2);

document.getElementById("btnDestruct").onclick = () => {
    
    const { name, age, profession } = person;

    const output = document.getElementById("output");
    output.innerHTML = `
        <p><strong>Nombre extraído:</strong> ${name}</p>
        <p><strong>Edad extraída:</strong> ${age}</p>
        <p><strong>Profesión extraída:</strong> ${profession}</p>
    `;
    console.log(name, age, profession);
};
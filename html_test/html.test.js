
import { expect, test } from "bun:test";
import express from "express"
import path from "path"
import { parse } from 'node-html-parser';
const app = express()
app.use(express.static(path.join(__dirname, 'public')))
app.listen(
    5500
)
// pinchar en la url para ver el html en el navegador
// http://localhost:5500
async function fetchData() {
    const response = await fetch("localhost:5500")
    const html = await response.text()
    const parsed = parse(html)
    return parsed
}

test("existe un elemento con id titulo", async () => {
    // arrange
    const parsed = await fetchData()
    // act
    const elemento = parsed.getElementById("titulo")
    console.log(elemento.classNames)
    // assert
    expect(elemento).not.toBeNull();
});

test("el contenido del elemento con id titulo", async () => {
    // arrange
    const parsed = await fetchData()
    // act
    const texto = parsed.getElementById("titulo").innerText
    // assert
    expect(texto).toBe("hola");
});
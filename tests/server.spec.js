const request = require("supertest");
const app = require("../index");

const sumar = (a, b) => a + b

const token = "token-falso"

describe("Ejemplos práctica", () => {
    it("SUMA", () => {
        const n1 = 10
        const n2 = 15
        const resultado  = sumar(n1, n2)
        expect(resultado).toBe(25)
    })
});

describe("Operaciones CRUD de cafes", () => {

    it("GET /cafes", async () => {
        const response = await request(app).get("/cafes").send();
        const status = response.statusCode
        const body = response.body
        
        expect(status).toBe(200)
        expect(body).toBeInstanceOf(Array)
        expect(body.length).toBeGreaterThan(0)
        expect(body[0]).toBeInstanceOf(Object)
    });

    it("POST /cafes", async () => {
        const newCafe = {
            id: Math.floor(Math.random() * 999),
            nombre: "Prueba desde testing"
        }
        const response = await request(app).post("/cafes").send(newCafe)
        const status = response.statusCode

        expect(status).toBe(201)
        expect(response.body).toContainEqual(newCafe)
    });

    it("PUT /cafes/1", async () => {
        const newModification = {
            id: 10,
            nombre: "Test PUT on testing env"
        }

        const response = await request(app).put("/cafes/1").send(newModification)
        const status = response.statusCode

        expect(status).toBe(400)
    });

    it("DELETE cafes/999", async () => {
        const response = await request(app).delete("/items/999").set("Authorizarion", "Bearer " + token).send()
        const status = response.statusCode

        expect(status).toBe(404)
    })
});

import request from "supertest"

const baseURL = "http://localhost:3000"
const text = "test123!"

describe("Message API Tests", () => {
  it("POST /api/message should create a message", async () => {
    const res = await request(baseURL).post("/api/message").send({ text })

    expect(res.status).toBe(201)
    expect(res.body.data.text).toBe(text)
  })

  it("GET /api/message should return posted messages", async () => {
    const res = await request(baseURL).get("/api/message")

    expect(res.status).toBe(200)
    expect(Array.isArray(res.body.data)).toBe(true)

    const exists = res.body.data.some((msg: any) => msg.text === text)
    expect(exists).toBe(true)
  })
})

import { renderToString } from "react-dom/server"
import MessagesPage from "../messages/page"

jest.mock("../../db", () => ({
  prisma: {
    message: {
      findMany: jest.fn().mockResolvedValue([
        { id: 1, text: "Hello RSC Test 1" },
        { id: 2, text: "Hello RSC Test 2" },
      ]),
    },
  },
}))

describe("MessagesPage RSC", () => {
  it("renders saved messages correctly", async () => {
    const html = renderToString(await MessagesPage())

    expect(html).toContain("Hello RSC Test 1")
    expect(html).toContain("Hello RSC Test 2")

    expect(html).toContain("ID")
    expect(html).toContain("Text")
  })
})

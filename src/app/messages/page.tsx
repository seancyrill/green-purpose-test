import { prisma } from "../../db"

export default async function MessagesPage() {
  /**
   * nearly got got :D I was thinking of using the route Ive created
   * then I remembered you said there shouldnt be clientside fetching
   * hopefully this is what you meant
   */
  const messages = await prisma.message.findMany()

  return (
    <main className="bg-[#111] min-h-svh text-[#eee] grid place-content-center p-4">
      <h1 className="text-4xl text-center p-2">Messages</h1>

      <table className="max-w-4xl">
        <thead>
          <tr>
            <th className="border p-2 text-center">ID</th>
            <th className="border p-2 text-left">Text</th>
          </tr>
        </thead>
        <tbody>
          {messages.map((msg, index) => (
            <tr key={index}>
              <td className="border p-2 text-center">{msg.id}</td>
              <td className="border p-2">{msg.text}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

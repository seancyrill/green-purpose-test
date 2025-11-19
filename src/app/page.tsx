import Link from "next/link"

export default function Home() {
  return (
    <main className="bg-[#111] min-h-svh text-[#eee] grid place-content-center p-4">
      <Link href={"/messages"} className="p-4 border rounded-lg">
        To Messages
      </Link>
    </main>
  )
}

"use client"
import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export default async function Home() {
  const { data: todos, error } = await supabase.from("todos").select("*")

  if (error) {
    console.error(error)
    return <p>Ошибка при загрузке: {error.message}</p>
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>📋 Список задач (из Supabase)</h1>
      <ul>
        {todos?.map((todo) => (
          <li key={todo.id}>
            <strong>{todo.task}</strong> — {todo.status}
          </li>
        ))}
      </ul>
    </main>
  )
}


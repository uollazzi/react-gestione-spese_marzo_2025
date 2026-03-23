import { useState } from "react"
import { type Expense } from "./models/expense"
import ExpenseList from "@/components/ExpenseList"
import { ExpenseForm, type ExpenseFormData } from "@/components/ExpenseForm"
import { Separator } from "./components/ui/separator"
import ExpenseFilter from "./components/ExpenseFilter"

export function App() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      category: "spesa",
      amount: 12,
      description: "Mele",
    },
    {
      id: 2,
      category: "bollette",
      amount: 13.99,
      description: "Spamflix",
    },
  ])

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id != id))
  }

  const addExpense = (data: ExpenseFormData) => {
    setExpenses([...expenses, { ...data, id: expenses.length + 1 }])
  }

  return (
    <div className="m-auto max-w-3xl p-4">
      <ExpenseFilter onSelectCategory={(c) => console.log(c)} />
      <Separator className="my-4" />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      <Separator className="my-4" />
      <ExpenseForm onNewExpense={addExpense} />
    </div>
  )
}

export default App

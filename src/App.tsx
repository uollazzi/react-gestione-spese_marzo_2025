import { useState } from "react"
import { type Expense } from "./models/expense"
import ExpenseList from "@/components/ExpenseList"
import { ExpenseForm, type ExpenseFormData } from "@/components/ExpenseForm"
import { Separator } from "./components/ui/separator"
import ExpenseFilter from "./components/ExpenseFilter"
import { Button } from "./components/ui/button"

export function App() {
  // tutte le spese
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      category: "Alimentari",
      amount: 12,
      description: "Mele",
    },
    {
      id: 2,
      category: "Svago",
      amount: 13.99,
      description: "Spamflix",
    },
  ])

  // categoria attualmente selezionata
  const [selectedCategory, setSelectedCategory] = useState("tutte")

  // visibilità form
  const [formVisible, setFormVisible] = useState(false)

  // spese filtrate
  const filteredExpenses =
    selectedCategory != "tutte"
      ? expenses.filter((e) => e.category == selectedCategory)
      : expenses

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((e) => e.id != id))
  }

  const addExpense = (data: ExpenseFormData) => {
    setExpenses([...expenses, { ...data, id: expenses.length + 1 }])
  }

  return (
    <div className="m-auto max-w-3xl p-4">
      <ExpenseFilter onSelectCategory={(c) => setSelectedCategory(c)} />
      <Separator className="my-4" />
      <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      <Separator className="my-4" />
      <Button
        className="my-4"
        variant={"secondary"}
        onClick={() => setFormVisible(!formVisible)}
      >
        {formVisible ? "Nascondi" : "Mostra"} form
      </Button>
      {formVisible && <ExpenseForm onNewExpense={addExpense} />}
    </div>
  )
}

export default App

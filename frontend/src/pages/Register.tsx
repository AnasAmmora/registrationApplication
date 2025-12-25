import { useState } from "react"
import type { FormEvent } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/context/Auth"
import { useTitle } from "@/hooks/useTitle"
import toast from "react-hot-toast"


interface RegisterResponse {
  success?: boolean
  message?: string
  token?: string
  errors?: Record<string, string[]>
}

export default function RegisterPage() {

  useTitle("Register");

  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  
  const handleRegister = async (e: FormEvent) => {
    e.preventDefault()
 

    try {
      const response = await fetch("https://localhost:7011/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          email,
          password,
          ConfirmPassword: confirmPassword,
        }),
      })

      const data: RegisterResponse = await response.json()

      if (!response.ok) {
        if (data.errors) {
          const errorMessages = Object.values(data.errors).flat().join(", ")
          setError(errorMessages)
        } else if (data.message) {
          setError(data.message)
        } else {
          setError("An error occurred during registration. Please try again")
        }
        return
      }

      // Successful registration
      const userData = { ...data, email }
      localStorage.setItem("currentUser", JSON.stringify(userData))
      await login(userData)
      toast.success("Registration successful!")
      navigate("/profile")
      
    } catch (err) {
      console.error("Registration error:", err)
      setError("Unable to connect to the server. Please check your internet connection")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center py-12">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Create an account</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">Enter your new account details</p>

        {error && (
          <div className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 p-4 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
             e-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password (at least 6 characters)"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
               Confirm password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <Button 
            type="submit" 
            disabled={loading} 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            {" Do you already have an account? "}
            <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
               Log in
            </Link>
          </p>
        </div>

        <div className="mt-4 text-center">
          <Link to="/" className="text-slate-600 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300">
            Back 
          </Link>
        </div>
      </Card>
    </div>
  )
}
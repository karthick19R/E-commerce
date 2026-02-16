import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useAuth = defineStore("auth", () => {

  const currentUser = ref(null)

  const users = reactive([
    {
      id: 1,
      name: "Karthick",
      email: "karthick@example.com",
      password: "karthick@example.com",
      role: "Admin"
    },
    {
      id: 2,
      name: "guru",
      email: "guru@example.com",
      password: "guru@example.com",
      role: "user"
    }
  ])

  function Login(credentials) {

    if (!credentials) return null

    const user = users.find(
      (u) =>
        u.email === credentials.email &&
        u.password === credentials.password
    )

    if (!user) return null

    currentUser.value = user
    console.log("currentUser : ",currentUser.value.id)
    return user
  }

  function logout() {
    currentUser.value = null
  }

  return { Login, logout, users, currentUser }
})

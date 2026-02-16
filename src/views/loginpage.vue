<script setup>
import { useAuth } from '@/stores/auth';
import { reactive } from 'vue';
import { useRouter } from 'vue-router'
import login from '@/components/login.vue';
const router = useRouter()
const authstore = useAuth()
const credentials = reactive({
    'email': '',
    'password': ''
})
function handleLogin(){
    const user = authstore.Login(credentials)
    console.log(user)
    if (!user) alert("Invalid Credentials")
    if(user.role === "Admin") {router.push('/admin')}
    else{router.push('/home')}
}
</script>
<template>
  <v-container
    fluid
    class="fill-height d-flex align-center justify-center"
  >
    <v-card width="420" elevation="6" class="pa-4">
      <v-card-title class="text-center text-h6 bg-primary text-white py-4">
        Login Page
      </v-card-title>

      <v-card-text>
        <login v-model="credentials" @login="handleLogin" />
      </v-card-text>
    </v-card>
  </v-container>
</template>


<style scoped>
.login-page {
    min-height: 100vh;
    background-color: #f5f5f5;
    display: flex;
    align-items: center;
    justify-content: center;
}

.min-height-100vh {
    min-height: 100vh;
}

.login-card {
    border-radius: 8px;
}
.login-wrapper {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

</style>
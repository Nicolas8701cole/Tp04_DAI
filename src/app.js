import express from "express"
import debuelveHora from "./time.js"

const app = express()

app.get("/", (req, res) => {
  res.send("Bienvenido a mi primer servidor con Node.js y Express")
})

app.get("/hora", (req, res) => {
  res.send(debuelveHora())
})

app.get("/fecha-completa", (req, res) => {
  const now = new Date
  const nowMoment = debuelveHora()
  const mes = now.getMonth() + 1
  const dia = now.getDate();
  const anio = now.getFullYear()
 res.send(nowMoment + ":" + dia  + ":" + mes + ":" + anio)
})
//Req lo que entra  // Res lo que zale

app.get("/ERROR", (req, res) => {
  res.status(404).send("🤖🤖ERROR: ANALIZANDO: NO HAY MENSAJE 😂👌🤖🤖")
})
app.use((req, res) => {
  res.status(404).send("🤖🤖ERROR: LA SEGUNDA VENIDA DE TUNG TUNG TUNG SAHUR ESTA AQUÍ😂👌🤖🤖")
})
//Xono! que no anda el tun.
export default app
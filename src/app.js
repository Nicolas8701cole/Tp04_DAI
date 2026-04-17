import express from "express"
import  debuelveHora  from "./time.js"

const app = express()

app.get("/", (req, res) => {
  res.send("Bienvenido a mi primer servidor con Node.js y Express")
})

export default app
import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()


const app = express()
app.use(express.json())
app.use(cors())


app.get('/users', async (req, res) => {

    const users = await prisma.user.findMany()
    res.json(users)
    
})

app.post('/users', async (req, res) => {

    await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })

    res.send("Usuario enviado")
})

app.put('/users/:id', async (req, res) => {

    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    })

    res.json(req.body)
})-

app.delete('/users/:id', async (req, res) => {

    await prisma.user.delete({
        where: {
            id: req.params.id
        },
    })

    res.json({message: "Usuario Deletado"})
})



app.listen(3001, () => {
  console.log('Servidor rodando na porta 3001');
});

/*
fabiobrug
JvOlRyFklHsWG1zp
*/
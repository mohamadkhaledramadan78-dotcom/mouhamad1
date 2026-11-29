import express from 'express'

const app = express()
const cors=cors();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/students', (req, res) => {
    let data=[{id:11,name:"mouhamad"},
        {id:13,name:"doummar"},
        {id:33,name:"ahamad"}]
       // console.log(data);
  res.send(data)
})

app.listen(PORT, () => {
  console.log('SERVER IS RINNING')
})
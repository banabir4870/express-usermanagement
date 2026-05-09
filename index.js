const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

// middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello From Users Management')
})

const users = [
    { id: 1, name: 'Ibrahim Mansur', email: 'ibra@gmail.com' },
    { id: 2, name: 'Arafat Islam', email: 'arafat@gmail.com' },
    { id: 3, name: 'Golam Rabbani', email: 'rabbani@gmail.com' },

]

app.get('/users', (req, res) => {
    res.send(users)
})

app.post('/users', (req, res)=>{
    console.log('data in request', req.body)
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send({success: true, data: newUser, message: 'User Added Successfully'});
})

app.get('/products', (req, res) => {
    res.send('Products Will Be Available Soon')
})

app.listen(port, () => {
    console.log(`Sever is running on port ${port}`)
})
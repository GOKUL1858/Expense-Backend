const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://gokulv9179_db_user:E18rRJ0SwDkaV5Qd@cluster0.dnoxrjm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

const expenseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    amount: { type: Number, required: true },
})
const Expense = mongoose.model("Expense",expenseSchema);
app.post('/addExpense', insertExpense);

async function insertExpense(req, res) {
    try {
        const newExpense = new Expense(req.body);
        await newExpense.save();
        res.send("expense added")
    } catch (error) {
        res.send("Error in adding response")
    }
}
app.get('/getExpenses',getExpense)
async function getExpense(req,res) {
    try{
        const expenses=await Expense.find();
        console.log(expenses)
        res.send(expenses)
    }catch(error){
        res.status(500).send("Error in fetching expenses")
    }
}
app.delete('/deleteExpense',deleteExpense)
async function deleteExpense(req,res) {
    try{
        const {id}=req.body
        await Expense.findByIdAndDelete(id)
        res.send("Expense deleted")
    }catch(error){
        res.status(500).send("Error in deleting expense")
    }
}
app.put('/updateExpense',updateExpense)
async function updateExpense(req,res){
    try{
        const{id,title,amount}=req.body
        await Expense.findByIdAndUpdate(id,{title,amount},{new:true});
        res.send("Expense updated")
    }catch(error){
        res.status(500).send("Error in updating expense")
    }
} 
app.listen(5000);
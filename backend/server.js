const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const app=express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/ecommerce")
  .then(()=>console.log("mongodb connected"))
  .catch((err)=>console.log(err));


const productRoutes=require('./routes/productRoutes');
const orderRoutes=require('./routes/orderRoutes');
const userRoutes=require('./routes/userRoutes');

app.use('/api/products',productRoutes);
app.use('/api/orders',orderRoutes);
app.use('/api/users',userRoutes);

app.listen(5000,()=>
{
    console.log("server running in the port 5000");
});
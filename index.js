import express from 'express';
import {connectDb} from './src/configs/DbConfig.js';
import categoryRouters from './src/routers/categoryRouters.js';
import productRouters from './src/routers/productRouters.js';
import reviewRouters from './src/routers/reviewRouters.js';

const app = express();
app.use(express.json());

app.get("/",(request,response)=>{
        response.send({message:'Welcome to category section'});
});

app.use("/categories", categoryRouters);
app.use("/products", productRouters);
app.use("/reviews", reviewRouters);

app.listen(7800, () => {
    connectDb();
});
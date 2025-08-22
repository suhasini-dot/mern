
//setp=2 create a connection
async function connection(){
await mongoose.connect('mongodb://localhost:27017')
}
//setp-3 create a schema

let productschema=new mongoose.Schema({
  name:{
    type:String,

  },
  price:{
    type:Number,

  },
  qty:{
    type:Number,

  },
  exp_date:{
   typr:Date,
   
  }
})
//step-4 create a model

let productmodel=mongoose.model('products',productschema)

app.listen(port,async function(){
    console.log(`This server is running on ${port}`)
    connection();
    console.log("db is connected");
    let p1=await productmodel.create({
        name:"one plus nord",
        price:25000,
        qty:500,
        exp_date:2029-7-3
    })
    console.log(p1)
    let p2=await productmodel.insertMany([
    {name:"iphone 13 pro",
    price:100000,
    qty:500,
    exp_date:2029-7-3
},{
    name:"iphone 13",
    price:750000,
    qty:500,
    exp_date:2029-8-6
}
])

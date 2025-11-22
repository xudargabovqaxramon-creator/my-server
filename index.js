const http = require("http")
const {read_file,write_file } = require("./file_manager/fs")

const app = http.createServer((req,res) =>{

    // animals 
    if (req.url === "/animals" && req.method === "GET") {
      const file_data = read_file("animals.json")
      
      res.writeHead(200,{"content-type": "application/json"})
      res.end(JSON.stringify(file_data))
    }


     if (req.url === "/add_animal" && req.method === "POST") {
        req.on( "data", (chunk) => {
            const data = JSON.parse(chunk)
            const file_data = read_file("animals.json")

           file_data.push(data);
           write_file("animals.json",file_data)

           res.writeHead(201, {"content-type" : "application/json"})
           res.end(JSON.stringify({
            message : " new animal added"
           }))
        })
    }

    // Cars
    if (req.url === "/cars_market" && req.method === "GET") {
      const file_data = read_file("cars.json")

      console.log(file_data);
      

      res.writeHead(200,{"content-type": "application/json"})
      res.end(JSON.stringify(file_data))
    }
    if (req.url === "/add_cars" && req.method === "POST") {
        req.on( "data", (chunk) => {
            const data = JSON.parse(chunk)
            const file_data = read_file("cars.json")

           file_data.push(data);
           write_file("cars.json",file_data)

           res.writeHead(201, {"content-type" : "application/json"})
           res.end(JSON.stringify({
            message : " new car added"
           }))
        })
    }

    //products 

    if (req.url === "/fruits" && req.method === "GET") {
      const file_data = read_file("fruits.json")

      console.log(file_data);
      

      res.writeHead(200,{"content-type": "application/json"})
      res.end(JSON.stringify(file_data))
    }
     if (req.url === "/add_fruits" && req.method === "POST") {
        req.on( "data", (chunk) => {
            const data = JSON.parse(chunk)
            const file_data = read_file("fruits.json")

           file_data.push(data);
           write_file("fruits.json",file_data)

           res.writeHead(201, {"content-type" : "application/json"})
           res.end(JSON.stringify({
            message : " new fruits added"
           }))
        })
    }

    // Masters workshop

    if (req.url === "/shop" && req.method === "GET") {
      const file_data = read_file("shop.json")

      console.log(file_data);
      

      res.writeHead(200,{"content-type": "application/json"})
      res.end(JSON.stringify(file_data))
    }
    if (req.url === "/add_item" && req.method === "POST") {
        req.on( "data", (chunk) => {
            const data = JSON.parse(chunk)
            const file_data = read_file("shop.json")

           file_data.push(data);
           write_file("shop.json",file_data)

           res.writeHead(201, {"content-type" : "application/json"})
           res.end(JSON.stringify({
            message : " new item added"
           }))
        })
    }

    //  Noutbook shop 
     if (req.url === "/noutbook_shop" && req.method === "GET") {
      const file_data = read_file("noutbook_shop.json")

      console.log(file_data);
      

      res.writeHead(200,{"content-type": "application/json"})
      res.end(JSON.stringify(file_data))
    }
    if (req.url === "/add_noutbook" && req.method === "POST") {
        req.on( "data", (chunk) => {
            const data = JSON.parse(chunk)
            const file_data = read_file("noutbook_shop.json")

           file_data.push(data);
           write_file("noutbook_shop.json",file_data)

           res.writeHead(201, {"content-type" : "application/json"})
           res.end(JSON.stringify({
            message : " new item added"
           }))
        })
    }

})

app.listen(3000, () => {
    console.log("server is running");
})
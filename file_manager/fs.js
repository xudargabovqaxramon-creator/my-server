const fs = require("fs")

const read_file = (fileName) => {
    return JSON.parse(fs.readFileSync(`./data/${fileName}`,"utf-8"))
}


const write_file = (fileName, data) => {
    return fs.writeFileSync(`./data/${fileName}`, JSON.stringify(data,null, 4))
}

module.exports= {
    read_file,
    write_file
}
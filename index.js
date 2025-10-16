const express = require('express')
const fs = require('fs')
const path = require('path')
const server = express();
const port = 3000;

server.use(express.static('public'));



function updatehitcounter(){
    const filePath= 'hits.txt';
    let hits = 0;
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, 'utf-8');
        hits = parseInt(data);
    }


    hits++;
    fs.writeFileSync(filePath, hits.toString());
    return hits;
}


server.get('/hits', (req, res)=>{
    const hits = updatehitcounter();
    res.json({hitCount:hits});
})

server.get('/goodbye/', function(req, res){
        res.send('<h>leave me alone!</h1');
});

server.get('/hello/', function(req, res){
        res.send('<h1>Hello World!</h1');
});

server.listen(port, function(){
    console.log(`Listening at http://localhost:${port}`)
})

function getRandomWord(){
    //Read the file
    const filePath = 'allwords.txt';
    if(fs.existsSync(filePath)){
        const data = fs.readFileSync(filePath, 'utf-8');
    //break up lines
    const lines = data.split('\n');
    //get random word
    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    //separate the parts
    const [word, part, defn] = randomLine.split('\t')
    //return data
    return {'word':word, 'part':part, 'definition':defn};
}
}
server.get('/wordRequest', (req, res) => {
    //function
    const wordInfo = getRandomWord();
    //response
    res.json(wordInfo)


});
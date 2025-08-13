const express = require('express');
const app = express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>Class Management</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            font-family: Arial, sans-serif;
        }
    </style>
</head>
<body>
    <h1 style="color: red; background: linear-gradient(to right, orange, coral); -webkit-background-clip: text; background-clip: text; color: transparent; text-shadow: 1px 1px 2px rgba(0,0,0,0.1);">Class Management</h1>
</body>
</html>

        `);


    });

app.listen(PORT, ()=>{
    console.log('Server is running on http://localhost:${PORT}');

    });
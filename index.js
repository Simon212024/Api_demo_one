import express from 'express';

const app  = express();

app.get('/', (request, response)=> {
    response.send('Getting all notes');
})

app.get('/search', (request, response)=>{
    const searchQuery = request.query.q;
    response.send(`Searching for notes with query: ${searchQuery}`);
})



app.post('/', (request, response)=>{
    response.send("Creating a new note");
})

app.patch('/update/:note_id',(request, response)=>{
    const noteId = request.params.note_id
    response.send(`Updating an existing note with id: ${noteId}!`);
})

app.delete('/delete/:note_id',(request, response)=>{
    response.send("Deleting an existing note");
})



app.listen(3000, ()=>{
    console.log("Server is running");
})
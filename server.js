import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 8080;

app.use(bodyParser.json());

let sports = ['Soccer', 'Handball', 'Volleyball', 'Cricket', 'Swimming'];

app.get('/', (req, res) => {
  res.send('Welcome to Midterm Application');
});

// Get All items
app.get('/api/spitems', (req, res) => {
    res.json(sports);
  });
  
// Get item by id
app.get('/api/spitems/:id', (req, res) => {
    try {
        const id = req.params.id;
        res.json(sports[id]);
    } catch {
        res.status(400).json({ error: 'Please enter valid id' });
    }
});
  
// POST add new item
app.post('/api/spitems', (req, res) => {
    try {
        const { sportName } = req.body;
        sports.push(sportName);
        res.json(sports);
    } catch {
        res.status(400).json({ error: 'Please enter valid id' });
    }
});
  
  // PUT update item by Id
app.put('/api/spitems/:id', (req, res) => {
    try {
        const id = req.params.id;
        const { sportName } = req.body;
        sports[id] = sportName;
        res.json(sports);
    } catch {
        res.status(400).json({ error: 'Please enter valid id' });
    }
});


// DELETE remove item by Id
app.delete('/api/spitems/:id', (req, res) => {
    try {
        const id = req.params.id;
        sports.splice(id, 1);
        res.json(sports);
    } catch {
        res.status(400).json({ error: 'Please enter valid id' });
    }
});
  
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );


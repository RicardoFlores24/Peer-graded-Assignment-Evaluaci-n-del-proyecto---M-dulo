const express = require('express');
const cors = require('cors');

const app = express();
const puerto = 3000;

app.use(cors());
app.use(express.json());

let notas = [
  { id: 1, texto: 'Repasar Angular' },
  { id: 2, texto: 'Practicar servicios' }
];

app.get('/api/notas', (req, res) => {
  res.json(notas);
});

app.post('/api/notas', (req, res) => {
  const texto = req.body.texto;

  if (!texto || !texto.trim()) {
    return res.status(400).json({ mensaje: 'El texto es requerido' });
  }

  const nuevaNota = {
    id: Date.now(),
    texto: texto.trim()
  };

  notas.push(nuevaNota);
  res.status(201).json(nuevaNota);
});

app.listen(puerto, () => {
  console.log(`API lista en http://localhost:${puerto}`);
});

const express = require('express');
const router = express.Router();

let futbolistas = [
    {id: 1, nombre: 'C.ronaldo', edad: 41},
    {id: 2, nombre: 'alexis sanchez', edad: 38},
    {id: 3, nombre: 'Casseli', edad: 75},
    {id: 4, nombre: 'Maripan', edad: 32},
    {id: 5, nombre: 'Cubarsi', edad: 19},
];

router.get(
    '/', (req, res) => {
        res.json(futbolistas);
    }
);

router.get(
    '/:id', (req, res) => {
        const futbolista = futbolistas.find(
            f => f.id === parseInt(req.params.id)
        );
        if(!futbolista){
            return res.status(404).json(
                { error: 'futbolista no encontrado' }
            );
        }
        res.json(futbolista);
    }
);

router.post(
    '/', (req, res) => {
        //usar dos atributos de la clase
        const {nombre, edad} = req.body;
        //generamos un id autoincremental simple
        const nuevoid = futbolistas.length > 0 ? futbolistas[futbolistas.length - 1].id + 1 : 1; 
        const nuevoFutbolista = {id: nuevoid, nombre, edad};
        //hacemos uso de empujar
        futbolistas.push(nuevoFutbolista);

        res.status(201).json(nuevoFutbolista);
    }
);

router.put('/:id', (req, res) => {
    const futbolista = futbolistas.find(f => f.id === parseInt(req.params.id));
    if(!futbolista) {
        return res.status(404).json({error: 'futbolista no encontrado'});
    }
    const { nombre, edad } = req.body;
    //actualizamos solo los campos que llegaron
    if(nombre !== undefined) futbolista.nombre = nombre; 
    if(edad !== undefined) futbolista.edad = edad;
    res.json(futbolista);
 });

 router.delete('/:id', (req, res) => {
    const index = futbolistas.findIndex(f => f.id === parseInt(req.params.id));
    if(index === -1){
        return res.status(404).json({ error: 'futbolista no encontrado'});
    }
    const eliminado = futbolistas.splice(index, 1)[0];
    res.json({mensaje: 'futbolista eliminado', futbolista: eliminado});
 });

 module.exports = router;
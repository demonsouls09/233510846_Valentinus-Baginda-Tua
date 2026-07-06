const express = require("express");
const router = express.Router();

const Mahasiswa = require("../models/Mahasiswa");

router.get("/", async (req, res) => {
    try {
        const data = await Mahasiswa.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const mahasiswa = new Mahasiswa({
            nama: req.body.nama,
            nim: req.body.nim
        });

        const hasil = await mahasiswa.save();

        res.status(201).json(hasil);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
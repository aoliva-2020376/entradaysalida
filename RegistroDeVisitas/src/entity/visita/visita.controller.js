import Visita from "./visita.model.js"

export const createVisita = async (req, res, next) => {
    try {

        const {nombre, dpi, fotoDPI, motivo, empresa, firmaDigital} = req.body;

        if (!nombre, !dpi, !fotoDPI, !motivo, !empresa, !firmaDigital){
            return res.status(400)
                        .send(
                            {
                                success: false, 
                                message: "Todos los campos son obligatorios"
                            }
                        )
        }

        const fechaActual = new Date();
        const mesActual = fechaActual.getMont() + 1

        const ultimaVisita = await Visita.find(
            {
                fecha: {
                    $gte: new Date(fechaActual.getFullYear(), mesActual - 1, 1),
                    $lt: new Date(fechaActual.getFullYear(), mesActual, 1)

                }
            }
        ).sort({ no: -1 }).limit(1)

        const nuevoNo = ultimaVisita.length ? ultimaVisita[0].no + 1 : 1;
        
        const nuevaVisita = new Visita (
            {
                no: nuevoNo,
                nombre,
                dpi,
                fotoDPI,
                motivo,
                empresa,
                firmaDigital,
                horaEntrada: fechaActual.toLocaleTimeString()
            }
        )

        await nuevaVisita.save()

        res.status(201).send(
            {
                success: true, 
                visita: nuevaVisita
            }
        )
    } catch (err) {
        next(err)
    }
}

export const obtenerVisitas = async (req, res, next) => {
    try {
        const visitas = await Visita.find().sort({ fecha: -1 })
        res.json({ success: true, visitas })
    } catch (err) {
        next(err);
    }
}

export const actualizarSalida = async (req, res, next) => {
    try {
        const { id }  = req.params;
        const horaSalida = new Date().toLocaleTimeString()

        const visitaActualizada = await Visita.findByIdAndUpdate(
            id,
            { horaSalida },
            { new: true }
        )

        if (!visitaActualizada) {
            return res.status(404).send(
                {
                    success: false,
                    message: "Visita no encontrada"
                }
            )
        }
    } catch (err) {
        next(err)
    }
}

import Land from '../models/land.js'

const LandController = {
    async index(req, res) {
        try {
            await LandController.tryIndex(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryIndex(req, res) {
        const lands = await Land.findAll()
        res.status(200)
        res.json({
            success: true,
            data: lands
        })
    },
    async show(req, res) {
        try {
            await LandController.tryShow(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryShow(req, res) {
        const land = await Land.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: land
        })
    },
    async store(req, res) {
        try {
            await LandController.tryStore(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryStore(req, res) {
        if(req.body.id) {
            delete req.body.id
        }        
        const land = await Land.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: land
        })
    },
    async update(req, res) {
        try {
            await LandController.tryUpdate(req, res)
        }catch(error) {
            let actualMessage = '';
            if(error.message == 'Fail! Record not found!') {
                actualMessage = error.message
                res.status(404)
            }else {
                res.status(500)
                actualMessage = 'Fail! The query is failed!'
            }
            
            res.json({
                success: false,
                message: actualMessage
            })
        }
    },
    async tryUpdate(req, res) {
        if(req.body.id) {
            delete req.body.id
        }        
        const recordNumber = await Land.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const land = await Land.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: land
        })
    },
    async destroy(req, res) {
        try {
            await LandController.tryDestroy(req, res)
        }catch(error) {
            res.status(500)
            res.json({
                success: false,
                message: 'Error! The query is failed!',
                error: error.message
            })
        }
    },
    async tryDestroy(req, res) {
        const land = await Land.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: land
        })
    }
}

export default LandController
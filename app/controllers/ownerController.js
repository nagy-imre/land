import Owner from '../models/owner.js'

const OwnerController = {
    async index(req, res) {
        try {
            await OwnerController.tryIndex(req, res)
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
        const owners = await Owner.findAll()
        res.status(200)
        res.json({
            success: true,
            data: owners
        })
    },
    async show(req, res) {
        try {
            await OwnerController.tryShow(req, res)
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
        const owner = await Owner.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: owner
        })
    },
    async store(req, res) {
        try {
            await OwnerController.tryStore(req, res)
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
        const owner = await Owner.create(req.body)
        res.status(201)
        res.json({
            success: true,
            data: owner
        })
    },
    async update(req, res) {
        try {
            await OwnerController.tryUpdate(req, res)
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
        const recordNumber = await Owner.update(req.body, {
            where: { id: req.params.id }
        })
        if(recordNumber == 0) {
            throw new Error('Fail! Record not found!')
        }
        const owner = await Owner.findByPk(req.params.id)
        res.status(200)
        res.json({
            success: true,
            data: owner
        })
    },
    async destroy(req, res) {
        try {
            await OwnerController.tryDestroy(req, res)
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
        const owner = await Owner.destroy({
            where: { id: req.params.id }
        })
        res.status(200)
        res.json({
            success: true,
            data: owner
        })
    }
}

export default OwnerController
const Router = require('express');
const router = new Router();
const controller = require('./authController');
const roleMiddleware = require('./middleware/roleMiddleware');

router.post('/registration', controller.registration);
router.post('/login', controller.login);


router.get('/users', roleMiddleware(['ADMIN']), controller.getUsers);

module.exports = router;
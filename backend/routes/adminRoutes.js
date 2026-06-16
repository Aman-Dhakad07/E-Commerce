const express = require("express");
const router = express("Router");
const auth = require("../middlewares/authMiddleware")
const admin = require("../middlewares/adminMiddleware")
const userController = require("../controllers/userController")
const categoryController = require('../controllers/categoryController');
const orderController = require('../controllers/orderController');

const {registerRules, loginRules, checkErrors } = require("../middlewares/validate");

router.use(auth,admin);


//Users
router.get("/users",userController.getallUsers);
router.get("/users/:id",userController.getuserbyId);
router.put("/users/:id",userController.updateUserById);
router.delete("/users/:id",userController.deleteUserbyId);
router.patch('/users/:id/activate', userController.activateUserById);
router.patch('/users/:id/deactivate', userController.deactivateUserById);



// Categories
router.post('/categories', categoryController.createCategory);
router.get('/categories', categoryController.getAllCategories);
router.get('/categories/:id', categoryController.getCategoryById);
router.put('/categories/:id', categoryController.updateCategoryById);
router.delete('/categories/:id', categoryController.deleteCategoryById);



// Orders (admin view)
router.get('/orders', orderController.getAllOrders);
router.patch('/orders/:id/status', orderController.updateOrderStatus);




module.exports = router;
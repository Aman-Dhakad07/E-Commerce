const express = require("express");
const router = express("Router");
const auth = require("../middlewares/authMiddleware")

const userController =require("../controllers/userController");
// const { registerRules, loginRules, checkErrors } = require('../middleware/validate');

const {registerRules, loginRules, checkErrors } = require("../middlewares/validate");


router.post("/register", registerRules, checkErrors, userController.createUser);

router.post("/login",loginRules, checkErrors,userController.login)

router.get("/Profile",auth,userController.getUserProfile)

router.put("/Profile",auth,userController.updateUserProfile)

router.put("/change-password",auth,userController.changePassword)

router.patch("/:id/deactivate",auth,userController.deactivateUserById)

module.exports =router;

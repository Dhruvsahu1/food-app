const express = require("express");
const foodController = require("../controllers/food.controller");
const authVerifier = require("../middlewares/auth.middleware");
const router = express.Router();
const multer = require("multer");
const upload = multer({
    storage: multer.memoryStorage(),

})

router.post("/",authVerifier.authFoodPartnerMiddleWare,upload.single("video"),foodController.foodCreate);

router.get("/",authVerifier.authUserMiddleWare,foodController.getFoodItems)
module.exports = router;
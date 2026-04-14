const app = require("express");
const router = app.Router();

const {getAllItems,
       getItemById,
       createItem,
       updateItem,
       deleteItem
      } = require("../controller/listController");

router.get("/",getAllItems);
router.get("/:id",getItemById);
router.post("/",createItem);
router.put("/:id",updateItem);
router.delete("/:id",deleteItem);

module.exports = router;
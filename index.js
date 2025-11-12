import { app } from "./src/app.js";
import { connectDb } from "./src/db/index.db.js";
import dotevn from "dotenv"


dotevn.config()
connectDb()
    .then(() => {
        app.listen(3000, () => {
            console.log("app is listen on the port ", 3000);
        })
    })
    .catch(() => {

    })

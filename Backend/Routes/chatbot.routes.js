import { Router } from "express"
import processUserPrompt from "../Controllers/chatbot.controller.js"

const router=Router()
router.post("/",processUserPrompt)
export default router
import { Router } from "express";
import { db } from "../db/index.js";
import { messages, users } from "../db/schema.js";
const route = Router();

route.get("/", async (req, res) => {
	const msgs = await db.select().from(messages);
	console.log(msgs)
	if (!msgs) return res.send("hello, there is no msg");
	res.send(msgs)
	//res.send(msgs)
})
route.post("/login", async (req, res) => {

	const { username, email, password } = req.body;
	const user = await db.insert(users).values({
		username, email, password
	}).returning();

	console.log(user);

	res.status(201).send("login done")

});
route.post("/messages", async (req, res) => {
	const { senderId, receiverId, content } = req.body;

	const msg = await db.insert(messages).values({
		senderId, receiverId, content
	}).returning();

	console.log(msg)

	res.status(201).send("msg posted")
});




export default route;

import bcrypt from "bcryptjs";
import {db } from "../db/index.js";
import { users } from "../db/schema.js"
import { generateJWT } from "../utils/jwt.js"
import { eq, or} from "drizzle-orm";

const no = (req, arg) => {
	return !req.body?.[arg]
}

const signup  = async (req, res) => {
	if (no(req, "username") || no(req, "password")
		|| no(req, "email" )) return res.status(400).json({message: "data missing"});

       const { username, email, password } = req.body;                       

        if (username.length < 3 || username.length > 20) return res.status(400).json({ message: "invalid username length"});
        
	if (password.length < 8) return res.status(400)
        .json({ message: "password length is short, must > 8"});

const exist = await db
  .select({ id: users.id })
  .from(users)
  .where(
    or(
      eq(users.email, email),
      eq(users.username, username)
    )
  )

        if (exist.length !== 0) return res.status(400)
        .json({message: "user already exist"});

        const hashed = await bcrypt.hash(password, 10)

const user = await db
  .insert(users)
  .values({
    username,
    email,
    password: hashed
  })
  .returning({
    id: users.id,
    username: users.username
  });

	const token = generateJWT(user.id, res)

        res.status(201).json({
                message: "success",
                user: user.username
        })

};

const login = async (req, res) => {
        if (no(req, "password") || no(req, "email" )) return res.status(400).json({message: "data missing"})

        const { username, email, password } = req.body;

const exist = await db
  .select({id: users.id, email: users.email, password: users.password})
  .from(users)                                                                  .where(
	  eq(users.email, email)
  )

        if (exist.length === 0) return res.status(400)
                .json({message: "invalid email or password"});

        const validpass = await
                bcrypt.compare(password, exist[0].password);
        if (!validpass) return res.status(400)
        .json({message: "invalid email or password"})

	
	const token = generateJWT(exist.id, res);


        res.status(201).json({
                message: "login succsessfully",
                user: exist.email
        })
}



const logout = async (req, res) => {
	res.cookie("jwt", "", {
		httpOnly: true,
		expires: new Date(0)
	});
	res.status(200).json({
		message: "logout successfully"
	})
}



export { signup, login, logout }

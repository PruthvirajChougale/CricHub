import ConnectToDB from "@/lib/db";
import UserDB from "@/models/user";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const jwtKey = process.env.JWT_SECRET_KEY;

export async function POST(req) {
  try {
    console.log("Connecting to DB...");
    await ConnectToDB();

    const body = await req.json();
    const { name, email, password } = body;
    console.log("Request body:", body);

    if (!name || !email || !password) {
      console.log("Missing fields");
      return new Response(JSON.stringify({ message: "All fields are required" }), { status: 400 });
    }

    console.log("Checking if user exists...");
    const existingUser = await UserDB.findOne({ email });
    if (existingUser) {
      console.log("User already exists");
      return new Response(JSON.stringify({ message: "User already exists" }), { status: 400 });
    }

    console.log("Hashing password...");
    const salt = await bcrypt.genSalt(12);
    const hashedPass = await bcrypt.hash(password, salt);

    console.log("Saving user...");
    const user = new UserDB({ name, email, password: hashedPass });
    await user.save();

    console.log("Generating JWT...");
    const payload = { user: { email: user.email } };
    const jwtToken = jwt.sign(payload, jwtKey, { expiresIn: "2h" });

    console.log("Signup successful");
    return new Response(JSON.stringify({ message: "Signup successful", jwtToken }), { status: 200 });
  } catch (error) {
    console.error("Signup error:", error);
    return new Response(JSON.stringify({ message: "Server error" }), { status: 500 });
  }
}

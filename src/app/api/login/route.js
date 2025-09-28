import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserDB from "@/models/user";
import ConnectToDB from "@/lib/db";

const jwtKey = process.env.JWT_SECRET_KEY;

export async function POST(req) {
  try {
    await ConnectToDB();

    const { email, password } = await req.json();

    const user = await UserDB.findOne({ email });
    if (!user) {
      return new Response(
        JSON.stringify({ message: "User not found" }),
        { status: 400 }
      );
    }

    const checkPass = await bcrypt.compare(password, user.password);
    if (!checkPass) {
      return new Response(
        JSON.stringify({ message: "Check your email and password again" }),
        { status: 401 }
      );
    }

    const payload = { user: { email: user.email } };
    const jwtToken = jwt.sign(payload, jwtKey, { expiresIn: "2h" });

    return new Response(
      JSON.stringify({ message: "Logged in successfully", jwtToken }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return new Response(
      JSON.stringify({ message: "Server error" }),
      { status: 500 }
    );
  }
}

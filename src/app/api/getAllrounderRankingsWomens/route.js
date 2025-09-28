import ConnectToDB from "@/lib/db";
import mongoose from "mongoose";
export async function GET(){
    try{
        await ConnectToDB();
        const data = await mongoose.connection.db.collection("player_allrounder_rankings_womens").find({}).toArray();

        return new Response(JSON.stringify(data), { status: 200 });
    }
    catch(error){
        return new Response(
            JSON.stringify({ message: "Server error" }),
            { status: 500 }
        );
    }
}
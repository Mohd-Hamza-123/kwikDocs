import connectDB from "@/conf/database";
import Playground from "@/models/playground.model";
import { NextRequest, NextResponse } from "next/server";


export async function GET(request: NextRequest) {
    try {

        await connectDB()
        const { userId, tech, pageParam } = await request.json()
        console.log(userId, tech)

        const projects = await Playground.find({ user: userId }).limit(10);

        return NextResponse.json({
            success: true,
            message: "Playground Projects Fetched",
            data: projects,
        })
    } catch (error: unknown) {
        const env = process.env.NODE_ENV
        return NextResponse.json({
            success: false,
            message: "Error fetching playgrounds",
            error: env === "development" ? (error instanceof Error ? error.message : "Unknown Error Occured") : "Internal Server Error"
        }, { status: 500 })
    }
}


export async function POST(request: NextRequest) {
    try {
        await connectDB()
        const body = await request.json()
        const { title, language, description } = body

        return NextResponse.json({
            success: true,
            message: "Code Saved",
            data: {
                title,
                language,
                description
            }
        }, { status: 200 })
    } catch (error: unknown) {
        return NextResponse.json({
            success: false,
            message: "Document Not Saved",
            error: error instanceof Error ? error.message : "Unknown Error Occured"
        }, { status: 400 })
    }
}


export async function PATCH(request: NextRequest) {
    try {
        await connectDB()
        const body = await request.json()
        const { title, language, description } = body

        return NextResponse.json({
            success: true,
            message: "Code Saved",
            data: {
                title,
                language,
                description
            }
        }, { status: 200 })
    } catch (error: unknown) {
        return NextResponse.json({
            success: false,
            message: "Document Not Saved",
            error: error instanceof Error ? error.message : "Unknown Error Occured"
        }, { status: 400 })
    }
}


export async function DELETE(request: NextRequest) {
    try {
        await connectDB()
        const body = await request.json()
        const { title, language, description } = body

        return NextResponse.json({
            success: true,
            message: "Code Saved",
            data: {
                title,
                language,
                description
            }
        }, { status: 200 })
    } catch (error: unknown) {
        return NextResponse.json({
            success: false,
            message: "Document Not Saved",
            error: error instanceof Error ? error.message : "Unknown Error Occured"
        }, { status: 400 })
    }
}
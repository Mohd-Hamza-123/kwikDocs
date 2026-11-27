import conf from "@/conf/conf";
import nodemailer from "nodemailer";
import connectDB from "@/conf/database";
import { NextRequest, NextResponse } from "next/server";
import uploadImage from "@/lib/imageConfig/imageUpload";

export async function POST(request: NextRequest) {
    try {

        const formData = await request.formData();
        const image = formData.get("image")

        if (!(image instanceof File)) {
            return NextResponse.json({
                success: false,
                message: "Image file is required"
            }, { status: 400 });
        }

        const imageObject = await uploadImage(image, "Test");
        console.log(imageObject)

        return NextResponse.json({
            success: true,
            // response
        }, { status: 200 });

    } catch (error: unknown) {

        const message = error instanceof Error ? error.message : 'An unknown error occurred';
        console.log(message)
        return NextResponse.json({
            success: false,
            message
        }, { status: 500 });

    }
}
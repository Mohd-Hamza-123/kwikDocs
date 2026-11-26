import conf from "@/conf/conf";
import nodemailer from "nodemailer";
import connectDB from "@/conf/database";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        console.log("Sending test email...")
        await connectDB();
        const body = await request.json();
        const { email } = body
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            auth: {
                user: conf.mail_user,
                pass: conf.mail_password
            }
        });

        const mailOptions = {
            from: conf.mail_user,
            to: email,
            subject: "Testing",
            html: "<h1>Testing</h1><p>This is a test email.</p>",
        }

        const response = await transporter.sendMail(mailOptions);

        return NextResponse.json({
            success: true,
            response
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
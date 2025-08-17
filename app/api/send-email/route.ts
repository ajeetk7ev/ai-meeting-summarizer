
import { NextRequest, NextResponse } from 'next/server';
import EmailTemplate from '@/lib/template';
import nodemailer from 'nodemailer'



export async function POST(req: NextRequest) {
    try {
        const { summary, toEmail, senderEmail } = await req.json();

        if (!summary || !senderEmail || !toEmail) {
            return NextResponse.json({ message: 'Summary, senderEmail and toEmail are required' }, { status: 400 });
        }

        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com", 
            port: 587,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        });

       const info =  await transporter.sendMail({
            from: senderEmail,
            to: toEmail,
            subject: "Metting Summary",
            html:EmailTemplate(summary, senderEmail)
        });


        return NextResponse.json({message:"Email send successfully", info}, {status:200})

    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: 'Failed to send email' }, { status: 500 });
    }
}


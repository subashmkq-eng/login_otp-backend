const nodemailer = require('nodemailer');

import { Request, Response } from 'express';

import { supabase } from "../supabase/client";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "subash.m.kq@gmail.com",
    pass: "wgxvrrfcoowmhwte",
  },
});

function generateOTP(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

export const sendMail = async (req: Request, res: Response): Promise<any> => {
  try {
    const { to } = req.body;

    if (!to) {
      return res.status(400).json({ success: false, message: "Email required" });
    }

    const otp = generateOTP();

    const { error } = await supabase
      .from("otps")
      .insert([{ email: to, otp }]);

    if (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: "Database insert failed" });
    }

    await transporter.sendMail({
      from: "subash.m.kq@gmail.com",
      to,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    });

    return res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
};


export const verifyOTP = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: "Email and OTP required" });
    }

    const { data, error } = await supabase
      .from("otps")
      .select("*")
      .eq("email", email)
      .order("created_at", { ascending: false })
      .limit(1);

    if (error || !data || data.length === 0) {
      return res.status(400).json({ success: false, message: "OTP expired or not found" });
    }

    if (data[0].otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    return res.json({ success: true, message: "OTP verified successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

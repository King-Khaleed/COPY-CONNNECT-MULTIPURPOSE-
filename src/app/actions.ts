"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof formSchema>) {
  try {
    // Here you would typically handle the form data, e.g., send an email, save to a database.
    // For this example, we'll just log it to the console.
    console.log("New contact form submission:");
    console.log("Name:", values.name);
    console.log("Email:", values.email);
    console.log("Message:", values.message);

    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return { success: false };
  }
}

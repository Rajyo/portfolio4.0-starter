"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { formSchema } from "@/lib/schema";
import { toast } from "sonner";
import { motion } from "motion/react";
import { opacity } from "@/lib/framer";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    const result = formSchema.safeParse(values);

    if (!result.success) {
      toast.error("Invalid data type.");
      setLoading(false);
    }

    const { name, email, message } = values;
    const templateParams = {
      user_name: name,
      user_email: email,
      user_subject: "",
      user_message: message,
    };

    await emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE as string,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE as string,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC as string
      )
      .then(
        () => {
          toast.success("Your message has been sent.");
          form.reset();
          setLoading(false);
        },
        (error) => {
          toast.error("Uh oh! Something went wrong.");
          form.reset();
          setLoading(false);
        }
      );
  }

  return (
    <Form {...form}>
      <motion.form
        onSubmit={form.handleSubmit(onSubmit)}
        initial="initial"
        animate="animate"
        variants={opacity}
        className="flex flex-col items-center gap-5 sm:gap-10"
      >
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter Name" {...field} className="py-6" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter Email"
                    {...field}
                    className="py-6"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter Message" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          disabled={loading}
          variant="main"
          className="mt-5 h-12 w-full cursor-pointer text-lg font-normal disabled:bg-(--color-custom-foreground-fivenary)"
          type="submit"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              Please wait
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            </div>
          ) : (
            "Send Message"
          )}
        </Button>
      </motion.form>
    </Form>
  );
}

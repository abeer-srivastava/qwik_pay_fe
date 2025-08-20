"use client";
import Headings from "@/components/Heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

const SignInSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type Inputs = z.infer<typeof SignInSchema>;

function SignIn() {
  const form = useForm<Inputs>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onTouched", // validates when fields are blurred/touched
  });

  const onSubmit = async (values: Inputs) => {
    try {
      console.log(JSON.stringify(values));
      const response=await axios.post("http://localhost:8080/api/v1/user/signin",JSON.stringify(values));
        if(!response){
            throw new Error("Error Occured during Signin");
        }
        form.reset();
    } catch (error: any) {
      console.error(error);
      
    }
  };

  return (
    <div className="bg-gray-100 flex flex-col h-screen w-screen justify-center items-center">
      <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
        <Headings>SignIn</Headings>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              className="w-full"
              type="submit"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Submitting..." : "Create account"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default SignIn;

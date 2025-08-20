"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SendMoneySchema = z.object({
  recipient: z.string().min(1, "Recipient is required"),
  amount: z.number().min(1, "Enter a valid amount"),
  note: z.string().optional(),
});

type SendMoneyInputs = z.infer<typeof SendMoneySchema>;

function SendMoney() {
  const form = useForm<SendMoneyInputs>({
    resolver: zodResolver(SendMoneySchema),
    defaultValues: {
      recipient: "",
      amount: 0,
      note: "",
    },
  });

  const onSubmit = (values: SendMoneyInputs) => {
    console.log("Sending money:", values);
    // 🔗 API call to backend here
    // await fetch("/api/send", { method: "POST", body: JSON.stringify(values) })
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-xl font-bold">
            Send Money
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              {/* Recipient */}
              <FormField
                control={form.control}
                name="recipient"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Recipient (Email / Phone / UPI ID)</FormLabel>
                    <FormControl>
                      <Input placeholder="example@qwikpay.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount (₹)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="1000"
                        {...field}
                        onChange={(e) =>
                          field.onChange(Number(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting ? "Sending..." : "Send Money"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

export default SendMoney;

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H1,
  Input,
  Lead,
  Textarea,
  toast,
} from "@base-front/ui";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function FormsPage() {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  function onSubmit(values: ContactValues) {
    toast(`Thanks, ${values.name} — we'll be in touch.`);
    form.reset();
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-8">
      <div>
        <H1>Forms</H1>
        <Lead>
          Validated with <code>zod</code>, wired through{" "}
          <code>react-hook-form</code> and <code>@base-front/ui</code>'s{" "}
          <code>Form</code> component.
        </Lead>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact example</CardTitle>
          <CardDescription>
            Copy this pattern for any form: define a zod schema, resolve it
            with <code>zodResolver</code>, and render fields with{" "}
            <code>FormField</code>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Ada Lovelace" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="ada@example.com" {...field} />
                    </FormControl>
                    <FormDescription>We'll only use this to reply.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea placeholder="What's on your mind?" rows={4} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={form.formState.isSubmitting}>
                Send
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Alert,
  AlertCircle,
  AlertDescription,
  AlertTitle,
  ArrowLeft,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Eye,
  EyeOff,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  H1,
  H2,
  H3,
  H4,
  HelpCircle,
  Inbox,
  Input,
  Label,
  Lead,
  LayoutGrid,
  Loader,
  MetricCard,
  Modal,
  ModalActions,
  Moon,
  Muted,
  P,
  RefreshCw,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Settings,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  Sun,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  toast,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@base-front/ui";

interface SectionDef {
  id: string;
  title: string;
}

interface SectionGroup {
  title: string;
  items: SectionDef[];
}

const NAV_GROUPS: SectionGroup[] = [
  {
    title: "Foundations",
    items: [
      { id: "typography", title: "Typography" },
      { id: "icons", title: "Icons" },
    ],
  },
  {
    title: "Forms",
    items: [
      { id: "buttons", title: "Button" },
      { id: "forms", title: "Input & Textarea" },
      { id: "select", title: "Select" },
      { id: "switch", title: "Switch" },
      { id: "form-validation", title: "Form (zod)" },
    ],
  },
  {
    title: "Data display",
    items: [
      { id: "badges", title: "Badge" },
      { id: "cards", title: "Card" },
      { id: "metric-cards", title: "MetricCard" },
      { id: "table", title: "Table" },
      { id: "avatar", title: "Avatar" },
      { id: "skeleton", title: "Skeleton" },
    ],
  },
  {
    title: "Overlays",
    items: [
      { id: "dialog", title: "Dialog" },
      { id: "modal", title: "Modal" },
      { id: "sheet", title: "Sheet" },
      { id: "drawer", title: "Drawer" },
      { id: "tooltip", title: "Tooltip" },
    ],
  },
  {
    title: "Feedback",
    items: [
      { id: "alert", title: "Alert" },
      { id: "toast", title: "Toast (sonner)" },
      { id: "separator", title: "Separator" },
    ],
  },
];

const ICONS = [
  { name: "AlertCircle", Icon: AlertCircle },
  { name: "ArrowLeft", Icon: ArrowLeft },
  { name: "ChevronLeft", Icon: ChevronLeft },
  { name: "ChevronRight", Icon: ChevronRight },
  { name: "ClipboardList", Icon: ClipboardList },
  { name: "Eye", Icon: Eye },
  { name: "EyeOff", Icon: EyeOff },
  { name: "HelpCircle", Icon: HelpCircle },
  { name: "Inbox", Icon: Inbox },
  { name: "LayoutGrid", Icon: LayoutGrid },
  { name: "Loader", Icon: Loader },
  { name: "Moon", Icon: Moon },
  { name: "RefreshCw", Icon: RefreshCw },
  { name: "Settings", Icon: Settings },
  { name: "Sun", Icon: Sun },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 space-y-4 border-b border-border pb-10">
      <H2 className="border-none pb-0">{title}</H2>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </section>
  );
}

const demoSchema = z.object({
  username: z.string().min(3, "At least 3 characters."),
});

function FormValidationDemo() {
  const form = useForm<z.infer<typeof demoSchema>>({
    resolver: zodResolver(demoSchema),
    defaultValues: { username: "" },
  });

  return (
    <Form {...form}>
      <form className="w-72 space-y-4" onSubmit={form.handleSubmit(() => {})}>
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="ada" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="sm">
          Validate
        </Button>
      </form>
    </Form>
  );
}

function Demo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-[12rem] flex-col gap-2 rounded-lg border border-border p-4">
      <Muted className="text-xs uppercase tracking-wide">{label}</Muted>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export function ComponentsPage() {
  const [switchOn, setSwitchOn] = useState(true);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-8 space-y-2">
        <H1>Components</H1>
        <Lead>Every component in @base-front/ui, grouped like a component library docs site.</Lead>
      </header>

      <div className="flex gap-10">
        <nav className="sticky top-6 hidden h-fit w-52 shrink-0 flex-col gap-5 lg:flex">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col gap-1">
              <Muted className="px-2 text-[11px] font-semibold uppercase tracking-wide">
                {group.title}
              </Muted>
              {group.items.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                >
                  {s.title}
                </a>
              ))}
            </div>
          ))}
        </nav>

        <div className="min-w-0 flex-1 space-y-10">
          <Section id="typography" title="Typography">
            <div className="w-full space-y-2">
              <H1>Heading 1</H1>
              <H2 className="border-none pb-0">Heading 2</H2>
              <H3>Heading 3</H3>
              <H4>Heading 4</H4>
              <P>Párrafo de texto (P) con el estilo base del cuerpo.</P>
              <Lead>Lead — texto destacado de introducción.</Lead>
              <Muted>Muted — texto secundario atenuado.</Muted>
            </div>
          </Section>

          <Section id="buttons" title="Button">
            <Demo label="variant">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </Demo>
            <Demo label="size">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="settings">
                <Settings />
              </Button>
            </Demo>
            <Demo label="state">
              <Button disabled>Disabled</Button>
              <Button>
                <Loader className="animate-spin" /> Cargando
              </Button>
            </Demo>
          </Section>

          <Section id="badges" title="Badge">
            <Demo label="variant">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </Demo>
          </Section>

          <Section id="cards" title="Card">
            <Card className="w-80">
              <CardHeader>
                <CardTitle>Título de la card</CardTitle>
                <CardDescription>Descripción secundaria de la card.</CardDescription>
              </CardHeader>
              <CardContent>
                <P>Contenido principal de la card.</P>
              </CardContent>
              <CardFooter className="gap-3">
                <Button variant="outline">Cancelar</Button>
                <Button>Aceptar</Button>
              </CardFooter>
            </Card>
          </Section>

          <Section id="metric-cards" title="MetricCard">
            <Demo label="base">
              <MetricCard className="w-56 rounded-xl border border-border p-4" label="Logins del mes" value={263} />
            </Demo>
            <Demo label="icon + trend">
              <MetricCard
                className="w-56 rounded-xl border border-border p-4"
                label="Órdenes del mes"
                value="4.360"
                icon={<ClipboardList className="size-5 text-muted-foreground" />}
                trend={{ dir: "up", text: "8% vs mes anterior" }}
              />
            </Demo>
            <Demo label="trend down">
              <MetricCard
                className="w-56 rounded-xl border border-border p-4"
                label="Órdenes del mes"
                value="1.940"
                trend={{ dir: "down", text: "5% vs mes anterior" }}
              />
            </Demo>
            <Demo label="sublabel + href">
              <MetricCard
                className="w-56 rounded-xl border border-border p-4"
                label="Mesas"
                value={500}
                icon={<LayoutGrid className="size-5 text-muted-foreground" />}
                sublabel="37 abiertas · ver →"
                href="/mesas"
              />
            </Demo>
          </Section>

          <Section id="forms" title="Form controls">
            <Demo label="Input + Label">
              <div className="w-56 space-y-2">
                <Label htmlFor="demo-input">Nombre</Label>
                <Input id="demo-input" placeholder="La Parrilla del Centro" />
              </div>
            </Demo>
            <Demo label="Input disabled">
              <div className="w-56 space-y-2">
                <Label htmlFor="demo-input-d">Alias</Label>
                <Input id="demo-input-d" disabled placeholder="deshabilitado" />
              </div>
            </Demo>
            <Demo label="Textarea">
              <div className="w-72 space-y-2">
                <Label htmlFor="demo-ta">Notas</Label>
                <Textarea id="demo-ta" placeholder="Escribí un comentario..." />
              </div>
            </Demo>
          </Section>

          <Section id="form-validation" title="Form (zod)">
            <Demo label="react-hook-form + zod + Form">
              <FormValidationDemo />
            </Demo>
            <div className="w-full text-sm text-muted-foreground">
              Type fewer than 3 characters and submit to see validation kick in.{" "}
              <Link to="/dashboard/forms" className="underline underline-offset-2">
                See the full example →
              </Link>
            </div>
          </Section>

          <Section id="select" title="Select">
            <Demo label="Select">
              <Select>
                <SelectTrigger className="w-56">
                  <SelectValue placeholder="Elegí un rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Owner">Dueño</SelectItem>
                  <SelectItem value="Operator">Adicionador</SelectItem>
                </SelectContent>
              </Select>
            </Demo>
          </Section>

          <Section id="switch" title="Switch">
            <Demo label="controlled">
              <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
              <Muted>{switchOn ? "Habilitado" : "Deshabilitado"}</Muted>
            </Demo>
            <Demo label="disabled">
              <Switch disabled />
            </Demo>
          </Section>

          <Section id="table" title="Table">
            <div className="w-full">
              <Table>
                <TableCaption>Usuarios del restaurante</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Rol</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Juan López</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Adicionador</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge>activo</Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Ana Soto</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Dueño</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="destructive">desactivado</Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Section>

          <Section id="alert" title="Alert">
            <Alert className="w-full max-w-xl">
              <AlertCircle className="size-4" />
              <AlertTitle>Atención</AlertTitle>
              <AlertDescription>
                Cambiar el alias del QR invalida los códigos QR ya impresos.
              </AlertDescription>
            </Alert>
          </Section>

          <Section id="avatar" title="Avatar">
            <Demo label="con imagen">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="avatar" />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
            </Demo>
            <Demo label="fallback (iniciales)">
              <Avatar>
                <AvatarFallback>LP</AvatarFallback>
              </Avatar>
            </Demo>
          </Section>

          <Section id="separator" title="Separator">
            <div className="w-full max-w-xl">
              <P>Arriba del separador</P>
              <Separator className="my-3" />
              <P>Abajo del separador</P>
            </div>
          </Section>

          <Section id="skeleton" title="Skeleton">
            <Demo label="loading placeholder">
              <div className="w-56 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            </Demo>
          </Section>

          <Section id="tooltip" title="Tooltip">
            <Demo label="hover">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Pasá el mouse</Button>
                  </TooltipTrigger>
                  <TooltipContent>Texto del tooltip</TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </Demo>
          </Section>

          <Section id="dialog" title="Dialog">
            <Demo label="Dialog (shadcn)">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Abrir Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Título del Dialog</DialogTitle>
                    <DialogDescription>Descripción del contenido del diálogo.</DialogDescription>
                  </DialogHeader>
                  <P>Cuerpo del diálogo.</P>
                  <DialogFooter>
                    <Button>Confirmar</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </Demo>
          </Section>

          <Section id="modal" title="Modal">
            <Demo label="Modal + ModalActions">
              <Modal
                trigger={<Button variant="outline">Abrir Modal</Button>}
                size="md"
              >
                {({ close }) => (
                  <>
                    <H3>¿Confirmar acción?</H3>
                    <P>Wrapper de alto nivel sobre Dialog usado en los flujos de la app.</P>
                    <ModalActions
                      onCancel={close}
                      onConfirm={() => {
                        toast("Confirmado");
                        close();
                      }}
                      confirmLabel="Confirmar"
                    />
                  </>
                )}
              </Modal>
            </Demo>
          </Section>

          <Section id="sheet" title="Sheet">
            <Demo label="Sheet (panel lateral)">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Abrir Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Título del Sheet</SheetTitle>
                    <SheetDescription>Panel deslizable desde el borde.</SheetDescription>
                  </SheetHeader>
                  <SheetFooter>
                    <Button>Guardar</Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </Demo>
          </Section>

          <Section id="drawer" title="Drawer">
            <Demo label="Drawer (panel inferior)">
              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Abrir Drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Título del Drawer</DrawerTitle>
                    <DrawerDescription>Panel deslizable, usado para el detalle de órdenes.</DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <Button>Cerrar</Button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </Demo>
          </Section>

          <Section id="toast" title="Toast (sonner)">
            <Demo label="toast()">
              <Button onClick={() => toast("Cambios guardados")}>Mostrar toast</Button>
              <Button variant="outline" onClick={() => toast.error("Algo salió mal")}>
                Toast de error
              </Button>
            </Demo>
          </Section>

          <Section id="icons" title="Icons">
            <div className="flex w-full flex-wrap gap-4">
              {ICONS.map(({ name, Icon }) => (
                <div key={name} className="flex w-24 flex-col items-center gap-2 rounded-lg border border-border p-3">
                  <Icon className="size-5" />
                  <Muted className="text-[10px]">{name}</Muted>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

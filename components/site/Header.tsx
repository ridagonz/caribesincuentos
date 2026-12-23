"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { BrandIcon, type Brand } from "@/components/BrandIcon";
import { TZ } from "@/lib/format";
import { ShareButton } from "./Share";

type Props = { nav: { name: string; slug: string }[]; social: { name: Brand; label: string; href: string }[]; siteName: string };

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { const t = () => setNow(new Date()); t(); const i = setInterval(t, 10_000); return () => clearInterval(i); }, []);
  const date = now && new Intl.DateTimeFormat("es-CO", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const time = now && new Intl.DateTimeFormat("es-CO", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).format(now);
  return (
    <p className="min-h-10 text-right text-sm leading-snug text-gris in-[.en-negro]:text-white/80" data-testid="reloj">
      {now && <><span className="first-letter:uppercase inline-block">{date}</span><br /><time dateTime={now.toISOString()} className="font-bold text-tinta in-[.en-negro]:text-white">{time}</time> en Colombia</>}
    </p>
  );
}

function SearchForm({ id, className = "" }: { id: string; className?: string }) {
  return (
    <form action="/buscar" role="search" className={`flex h-11 border border-noche bg-white text-noche ${className}`}>
      <label htmlFor={id} className="sr-only">Buscar noticias</label>
      <input id={id} name="q" type="search" required minLength={2} maxLength={200} placeholder="Buscar noticias" className="w-full min-w-0 px-3 text-base outline-offset-[-3px]" />
      <button aria-label="Buscar" className="grid w-11 shrink-0 place-items-center bg-marca text-noche"><Search size={20} /></button>
    </form>
  );
}

const Socials = ({ items }: { items: Props["social"] }) => (
  <ul className="flex gap-1">{items.map((s) => (
    <li key={s.name}><a href={s.href} target="_blank" rel="noopener" aria-label={`${s.label} de Caribe Sin Cuentos`} className="grid size-11 place-items-center hover:bg-marca hover:text-noche"><BrandIcon name={s.name} size={20} /></a></li>
  ))}</ul>
);

export function Header({ nav, social, siteName }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [search, setSearch] = useState(false);
  const mark = useRef<HTMLDivElement>(null);
  useEffect(() => { setOpen(false); setSearch(false); }, [path]);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { setStuck(!e.isIntersecting); if (e.isIntersecting) setSearch(false); });
    if (mark.current) o.observe(mark.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", esc); };
  }, [open]);
  const links = [{ name: "Inicio", slug: "" }, ...nav];
  const active = (slug: string) => (slug ? path === `/${slug}` || path.startsWith(`/${slug}/`) : path === "/");

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[70] focus:bg-white focus:p-3 focus:font-bold">Ir al contenido</a>
      {/* Escritorio: cabezote blanco con el logo y el nombre */}
      <div className="hidden bg-white lg:block">
        <div className="contenedor flex items-center justify-between gap-8 py-3">
          <Link href="/" className="flex items-center gap-4" aria-label={`${siteName}, ir al inicio`}>
            <Image src="/marca/logo-csc.png" alt="Logo de Caribe Sin Cuentos" width={108} height={108} preload />
            <span className="text-[2.6rem] font-black leading-[0.86] tracking-[-0.04em] text-noche [font-stretch:88%]">Caribe<br />Sin Cuentos</span>
          </Link>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1"><Socials items={social} /><ShareButton className="ml-2 flex h-11 items-center gap-2 bg-marca px-4 text-sm font-bold text-noche hover:bg-noche hover:text-white" /></div>
            <div className="flex items-center gap-5"><Clock /><SearchForm id="buscar-cabezote" className="w-72" /></div>
          </div>
        </div>
      </div>
      <div ref={mark} aria-hidden className="h-px -mb-px" />

      <header className="sticky top-0 z-50">
        {/* Escritorio: barra de secciones; al fijarse incorpora logo, búsqueda y compartir */}
        <div data-fijo={stuck} data-testid="menu" className="en-negro hidden bg-noche text-white lg:block">
          <div className="contenedor flex h-13 items-stretch">
            {stuck && <Link href="/" aria-label="Ir al inicio" className="mr-3 flex items-center"><Image src="/marca/logo-csc.png" alt="" width={44} height={44} /></Link>}
            <nav aria-label="Secciones" className="sin-barra flex flex-1 items-stretch justify-between overflow-x-auto">
              {links.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`} aria-current={active(l.slug) ? "page" : undefined}
                  className={`flex shrink-0 items-center text-[0.9375rem] font-bold hover:bg-white/12 aria-[current=page]:bg-marca aria-[current=page]:text-noche ${stuck ? "px-1.5 xl:px-2" : "px-2.5"}`}>{l.name}</Link>
              ))}
            </nav>
            {stuck && (
              <div className="ml-2 flex items-center">
                <button type="button" aria-label="Buscar noticias" aria-expanded={search} onClick={() => setSearch(!search)} className="grid size-11 place-items-center hover:bg-marca hover:text-noche"><Search size={20} /></button>
              </div>
            )}
          </div>
          {stuck && search && <div className="contenedor pb-3"><SearchForm id="buscar-fijo" className="ml-auto w-96" /></div>}
          {!stuck && <div aria-hidden className="vueltiao" />}
        </div>

        {/* Móvil */}
        <div className="border-b-4 border-noche bg-white text-noche lg:hidden">
          <div className="flex h-16 items-center justify-between px-1">
            <button type="button" aria-label="Abrir el menú" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen(true)} className="grid size-12 place-items-center"><Menu /></button>
            <Link href="/" className="flex items-center gap-2" aria-label={`${siteName}, ir al inicio`}>
              <Image src="/marca/logo-csc.png" alt="Logo de Caribe Sin Cuentos" width={54} height={54} preload />
              <span className="text-[1.35rem] font-black leading-[0.88] tracking-[-0.035em] [font-stretch:88%]">Caribe<br />Sin Cuentos</span>
            </Link>
            <button type="button" aria-label="Buscar noticias" aria-expanded={search} onClick={() => setSearch(!search)} className="grid size-12 place-items-center">{search ? <X /> : <Search />}</button>
          </div>
          {search && <div className="px-3 pb-3"><SearchForm id="buscar-movil" /></div>}
        </div>
      </header>

      {open && (
        <div id="menu-movil" role="dialog" aria-modal="true" aria-label="Menú" className="en-negro fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-noche text-white lg:hidden">
          <div className="flex h-15 items-center justify-between px-1">
            <button type="button" autoFocus aria-label="Cerrar el menú" onClick={() => setOpen(false)} className="grid size-12 place-items-center"><X /></button>
            <ShareButton className="flex h-12 items-center gap-2 px-4 text-sm font-semibold" />
          </div>
          <nav aria-label="Secciones" className="flex-1 px-5 py-2">
            {links.map((l) => (
              <Link key={l.slug} href={`/${l.slug}`} onClick={() => setOpen(false)} aria-current={active(l.slug) ? "page" : undefined}
                className="block border-b border-white/20 py-2.5 text-2xl font-extrabold tracking-tight aria-[current=page]:text-marca">{l.name}</Link>
            ))}
          </nav>
          <div className="flex items-center justify-between border-t-4 border-marca px-3 py-4"><Socials items={social} /><Clock /></div>
        </div>
      )}
    </>
  );
}

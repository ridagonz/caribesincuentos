import { slugify } from "./slug";
export const DEPARTMENTS = ["Amazonas","Antioquia","Arauca","Atlántico","Bogotá D.C.","Bolívar","Boyacá","Caldas","Caquetá","Casanare","Cauca","Cesar","Chocó","Córdoba","Cundinamarca","Guainía","Guaviare","Huila","La Guajira","Magdalena","Meta","Nariño","Norte de Santander","Putumayo","Quindío","Risaralda","San Andrés y Providencia","Santander","Sucre","Tolima","Valle del Cauca","Vaupés","Vichada"];
export const deptSlug = slugify;
export const deptBySlug = (s: string) => DEPARTMENTS.find((d) => slugify(d) === s);

const CARIBE = new Set(["Atlántico","Bolívar","Cesar","Córdoba","La Guajira","Magdalena","San Andrés y Providencia","Sucre"]);
export const isCaribe = (d: string) => CARIBE.has(d);

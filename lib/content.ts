// All site copy lives here. Items marked SAMPLE are placeholders: replace before launch.

export const company = {
  name: "Steel & Fabrics",
  tagline: "Steel supply and fabrication, built to your drawing.",
  email: "sales@example.com", // SAMPLE
  phone: "+00 00000 00000", // SAMPLE
  address: "Your street, city, postcode", // SAMPLE
  hours: "Mon to Sat, 9 am to 6 pm", // SAMPLE
};

export const enquiryTips = ["Product, grade and size", "Quantity or weight", "Delivery location and date", "A drawing, if you need fabrication"];

export const nav = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export type Slide = { title: string; text: string; image: string; href: string; video?: string };

export const slides: Slide[] = [
  { title: "Steel that holds its promise", text: "Coils, sections, pipes and sheets for every scale of work.", image: "/images/steel-stock.webp", href: "/products" },
  { title: "Fabricated to your drawing", text: "Cutting, bending, welding and finishing under one roof.", image: "/images/construction-site.webp", href: "/industries" },
  { title: "From mill to site", text: "We source, cut and deliver the steel your job needs.", image: "/images/steel-plant.webp", href: "/products" },
];

// SAMPLE figures, invented for layout: replace with real numbers before launch.
export type Stat = { value: string; label: string; icon: "years" | "projects" | "tonnes" | "cities" };

export const stats: Stat[] = [
  { value: "15+", label: "Years in business", icon: "years" },
  { value: "350+", label: "Projects delivered", icon: "projects" },
  { value: "12k", label: "Tonnes supplied a year", icon: "tonnes" },
  { value: "25", label: "Cities served", icon: "cities" },
];

export type Product = { slug: string; name: string; summary: string; image: string; uses: string[] };

export type ProductDetail = { overview: string; specs: [label: string, value: string][]; services: string[] };

// SAMPLE specifications: common market ranges, not your stock list. Confirm each one before launch.
export const productDetails: Record<string, ProductDetail> = {
  coils: {
    overview: "Flat steel wound into coil for continuous processing. Choose hot rolled for structural parts, cold rolled for a smooth finish and close thickness control, or galvanised where rust protection matters.",
    specs: [["Types", "Hot rolled, cold rolled, galvanised"], ["Thickness", "0.3 mm to 12 mm"], ["Width", "600 mm to 1,500 mm; slit strip on request"], ["Grades", "Commercial, drawing and structural"]],
    services: ["Slitting to width", "Cut-to-length sheets", "Edge trimming"],
  },
  structural: {
    overview: "Hot rolled sections that carry the loads in buildings, sheds, platforms and bridges. We can supply them in stock lengths or cut, drilled and welded to your drawing.",
    specs: [["Sections", "I-beams, channels, angles, flats"], ["Depth", "75 mm to 600 mm"], ["Length", "6 m and 12 m stock; cut to order"], ["Grades", "IS 2062 E250 and E350"]],
    services: ["Cutting and drilling", "Welded assemblies", "Primer coating"],
  },
  tubes: {
    overview: "Hollow sections with a good strength-to-weight ratio, used for frames, handrails, scaffolding and fluid lines. Available in black or galvanised finish.",
    specs: [["Shapes", "Round, square, rectangular"], ["Size", "15 mm to 300 mm"], ["Wall thickness", "1.2 mm to 12 mm"], ["Finish", "Black or galvanised"]],
    services: ["Cut to length", "Bending", "Threading and end preparation"],
  },
  sheets: {
    overview: "Flat material for roofing, flooring, cladding and fabricated parts. Plain plate for machining and welding, chequered plate for grip, and profiled sheet for roofs and walls.",
    specs: [["Types", "Plain, chequered, profiled"], ["Thickness", "0.5 mm to 50 mm"], ["Standard sizes", "1,250 x 2,500 mm and 1,500 x 6,000 mm"], ["Grades", "Commercial and structural"]],
    services: ["Shearing and profile cutting", "Bending and folding", "Punching"],
  },
};

export const orderSteps = [
  { name: "1. Send your list", text: "Share sizes, grades, quantities or a drawing." },
  { name: "2. Get a quote", text: "We confirm availability, price and lead time." },
  { name: "3. Receive your order", text: "We cut, check and deliver to your site." },
];

export const products: Product[] = [
  { slug: "coils", name: "Coils & Strips", summary: "Hot rolled, cold rolled and galvanised coil, slit to width.", image: "/images/product-coils.webp", uses: ["Appliances", "Vehicle parts", "Roll forming"] },
  { slug: "structural", name: "Structural Sections", summary: "Beams, channels, angles and flats for load-bearing frames.", image: "/images/product-structural.webp", uses: ["Warehouses", "Bridges", "Mezzanines"] },
  { slug: "tubes", name: "Pipes & Tubes", summary: "Round, square and rectangular hollow sections.", image: "/images/product-tubes.webp", uses: ["Handrails", "Scaffolding", "Fluid lines"] },
  { slug: "sheets", name: "Sheets & Plates", summary: "Plain, chequered and profiled sheet, cut to size.", image: "/images/product-sheets.webp", uses: ["Roofing", "Flooring", "Enclosures"] },
];

export const industries = [
  { name: "Construction", image: "/images/construction-site.webp", products: ["structural","sheets"], text: "Frames, reinforcement and roofing for homes and commercial buildings." },
  { name: "Infrastructure", image: "/images/steel-plant.webp", products: ["structural","tubes"], text: "Fabricated members for bridges, transit and public works." },
  { name: "Automotive", image: "/images/product-coils.webp", products: ["coils","sheets"], text: "Consistent strip and sheet for pressed and formed parts." },
  { name: "Manufacturing", image: "/images/control-room.webp", products: ["tubes","sheets"], text: "Machine bases, racks, hoppers and custom assemblies." },
];

export const commitments = [
  { name: "Recycling offcuts", text: "Scrap is sorted by grade and returned for re-melting." },
  { name: "Smarter cutting", text: "Nesting plans reduce waste from every plate." },
  { name: "Safe workshops", text: "Training, protective equipment and daily checks." },
];

// SAMPLE news items.
export const news = [
  { date: "2026-12-01", title: "Sample: new cutting line commissioned", text: "Replace with your own announcement." },
  { date: "2026-11-10", title: "Sample: meet us at the trade fair", text: "Replace with your own event details." },
  { date: "2026-10-05", title: "Sample: expanded delivery area", text: "Replace with your own update." },
];

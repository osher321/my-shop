// src/app/page.tsx
import ProductCard from "../components/ProductCard";
import "../styles/globals.css";

const products = [
    { id: "1", title: "Cucumber", price: 149.0, image: "/images/cucumber.webp", description: "Fresh cucumber" },
    { id: "2", title: "Carrot", price: 79.9, image: "/images/carrot.webp", description: "Orange carrot" },
    { id: "3", title: "Banana", price: 59.5, image: "/images/Banana.webp", description: "Yellow banana" },
    { id: "1", title: "Cucumber", price: 149.0, image: "/images/cucumber.webp", description: "Fresh cucumber" },
    { id: "2", title: "Carrot", price: 79.9, image: "/images/carrot.webp", description: "Orange carrot" },
    { id: "3", title: "Banana", price: 59.5, image: "/images/Banana.webp", description: "Yellow banana" },
    { id: "1", title: "Cucumber", price: 149.0, image: "/images/cucumber.webp", description: "Fresh cucumber" },
    { id: "2", title: "Carrot", price: 79.9, image: "/images/carrot.webp", description: "Orange carrot" },
    { id: "3", title: "Banana", price: 59.5, image: "/images/Banana.webp", description: "Yellow banana" },
    { id: "1", title: "Cucumber", price: 149.0, image: "/images/cucumber.webp", description: "Fresh cucumber" },
    { id: "2", title: "Carrot", price: 79.9, image: "/images/carrot.webp", description: "Orange carrot" },
    { id: "3", title: "Banana", price: 59.5, image: "/images/Banana.webp", description: "Yellow banana" },
    { id: "1", title: "Cucumber", price: 149.0, image: "/images/cucumber.webp", description: "Fresh cucumber" },
    { id: "2", title: "Carrot", price: 79.9, image: "/images/carrot.webp", description: "Orange carrot" },
    { id: "3", title: "Banana", price: 59.5, image: "/images/Banana.webp", description: "Yellow banana" }
];


export default function Page() {
    return (
        <main style={{ padding: "1.2em", maxWidth: 1000, margin: "0 auto" }}>
            <h1>החנות שלי</h1>
            <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(18em, 1fr))", gap: "1em", marginTop: "1em" }}>
                {products.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </section>
        </main>
    );
}

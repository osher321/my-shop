// src/components/ProductCard.tsx

// מייבאים את קומפוננטת Image של Next.js שמטפלת בטעינת תמונות אופטימלית
import Image from "next/image";

// מייבאים את קובץ ה-CSS המודולרי שמכיל את הסגנונות של הקומפוננטה
import styles from "../styles/ProductCard.module.css";

// הגדרת סוג TypeScript למוצר
// סוג זה מגדיר אילו שדות מצופה שיהיו באובייקט מוצר
type Product = {
  id: string;                // מזהה ייחודי למוצר
  title: string;             // שם המוצר
  price: number;             // מחיר המוצר
  image?: string;            // כתובת התמונה (אופציונלי)
  description?: string;      // תיאור המוצר (אופציונלי)
};

// הגדרת הקומפוננטה ProductCard
// קומפוננטת React שמקבלת prop אחד בשם product מסוג Product
export default function ProductCard({ product }: { product: Product }) {

  return (
    // תגית article משמשת כמיכל לכל תוכן הקומפוננטה
    // מחלקת CSS מקובץ ProductCard.module.css
    <article className={styles.card}>

      {/* מיכל לתמונה */}
      <div className={styles.imageWrap}>
        {/* אם יש תמונה, מציגים אותה באמצעות קומפוננטת Image של Next.js */}
        {product.image ? (
          <Image
            src={product.image}          // כתובת התמונה
            alt={product.title}          // טקסט אלטרנטיבי
            fill                         // ממלא את המיכל
            sizes="(max-width: 600px) 100vw, 33vw" // רספונסיביות – גודל לפי מסך
          />
        ) : (
          // אם אין תמונה, מציגים placeholder
          <div className={styles.placeholder}>No image</div>
        )}
      </div>

      {/* גוף הכרטיס */}
      <div className={styles.body}>
        <h3 className={styles.title}>{product.title}</h3>      {/* שם המוצר */}
        <p className={styles.desc}>{product.description}</p>   {/* תיאור המוצר */}

        {/* סיום הכרטיס עם מחיר וכפתור */}
        <div className={styles.footer}>
          <span className={styles.price}>₪{product.price.toFixed(2)}</span> {/* מחיר */}
          <button className={styles.buy}>הוספה לסל</button>                  {/* כפתור הוספה לסל */}
        </div>
      </div>
    </article>
  );
}

import { Roboto } from "next/font/google"; 
import "./globals.css";

// ফন্ট ডিক্লেয়ারেশন
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata = {
  title: "Digital Timer Switch",
  description: "Best Digital Timer Switch in Bangladesh",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className={`${roboto.className} antialiased`}>
        {/* কোনো প্রোভাইডার লাগবে না, ডাইরেক্ট চিলড্রেন! */}
        {children}
      </body>
    </html>
  );
}
// import "./globals.css";

// export const metadata = {
//   title: "Digital Timer Switch",
//   description: "Best Digital Timer Switch in Bangladesh",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="bn">
//       <body>

//           {children}

//       </body>
//     </html>
//   );
// }
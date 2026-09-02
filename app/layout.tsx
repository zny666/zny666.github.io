import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ningyue Zhang · Cryptography & Systems",
  description: "Academic portfolio of Ningyue Zhang, an M.S. student in Cybersecurity at Shanghai Jiao Tong University.",
  metadataBase: new URL("https://zny666.github.io"),
  openGraph: {
    title: "Ningyue Zhang · Cryptography × Systems",
    description: "Research in efficient cryptographic implementations across FPGA, RISC-V and heterogeneous systems.",
    type: "website",
    images: [{ url: "/og.png", width: 1742, height: 909, alt: "Ningyue Zhang · Cryptography × Systems" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ningyue Zhang · Cryptography × Systems",
    description: "Research in efficient cryptographic implementations across FPGA, RISC-V and heterogeneous systems.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

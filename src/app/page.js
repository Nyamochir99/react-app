import React from "react";
import { Roboto } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { BigContent } from "@/components/BigContent";
import { Header } from "@/components/Header";
const roboto = Roboto({
  subsets: ["latin"],
});
const Home = () => {
  return (
    <div className={`${roboto.className} gap-3 flex flex-col`}>
      <Navbar />
      <Header />
      <BigContent
        header1={"iPhone 16 Pro"}
        header2={"Hello, Apple Intelligence."}
        but1={"Learn more"}
        but2={"Buy"}
        bgImage={"images/16pro.jpg"}
      />
      <BigContent />
      <BigContent />
    </div>
  );
};

export default Home;

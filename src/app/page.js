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
        bgImage={"/images/16pro.jpg"}
        isBlue={true}
      />
      <BigContent
        header1={"iPhone 16"}
        header2={"Hello, Apple Intelligence."}
        but1={"Learn more"}
        but2={"Buy"}
        bgImage={"/images/16.jpg"}
        isBlue={false}
      />
      <BigContent
        header1={"Gift magic."}
        header2={"Make their holiday whish come true."}
        but1={"Shop gifts"}
        bgImage={"/images/gift.jpg"}
        isBottom={true}
      />
    </div>
  );
};

export default Home;

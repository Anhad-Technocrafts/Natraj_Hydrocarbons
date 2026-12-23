
import { useEffect } from "react";
import Aos from "aos";
import React from "react";
import PageHeading from "../../Components/PageHeading";
import ContactSection from "../../Components/Contact";
import CardSection from "../../Components/CardSection";
import { pageTitle } from "../../helper";

export default function ContactPage() {

  useEffect(() => {
      Aos.init({
        disable: 'mobile',
        duration: 1200,
        delay: 0.2,
        once: true
      });
      return () => Aos.refreshHard(); // Cleanup function
    }, []);
    
  const BreadcrumbsData = {
    backgroundImage: "/assets/img/contact_heading_bg.jpg",
    title: "Buy fuel, supply plastic or talk about the next plant.",
    breadcrumbs: [
      { label: "Home", link: "/" },
      { label: "Contact", active: true },
    ],
  };

  const contactData = {
    locationUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.2439041246907!2d88.35056417651381!3d22.569979279493484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277af7b58c38f%3A0x36a425b19ed612f4!2sBentinck%20St%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1749970116126!5m2!1sen!2sin",

  };

  // const cardData = {
  //   backgroundImage: "/assets/img/card_bg.jpg",
  //   tags: ["Home", "Garden", "Landscape Design", "Expert"],
  //   title: "MAKE YOUR DREAM <br /> GARDEN INTO REALITY",
  //   buttonLink: "/projects",
  // };
  pageTitle("Contact | NHC");
  return (
    <>
      <PageHeading data={BreadcrumbsData} />
      <ContactSection data={contactData} />
      {/* <CardSection data={cardData} /> */}
    </>
  );
}

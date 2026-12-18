import Container from "../shared/container";
import SiteHeading from "../shared/site-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";

export const FAQ_DATA = [
  {
    question: "What is Rief and how does it work?",
    answer:
      "Rief is a quoting and booking platform for independent service businesses. Set up your services, share them with clients, receive booking requests and approve the jobs that work for you. Everything stays organised in one place.",
  },
  {
    question: "Do my clients need a Rief account?",
    answer:
      "No. Clients simply open your shared link, choose optional extras, enter their preferred time and contact details, and send their request. No sign-up required.",
  },
  {
    question: "Do I need my own website?",
    answer:
      "No. Rief automatically creates a shareable online shopfront for your business, complete with individual service pages. Share them through WhatsApp, social media, email or QR codes.",
  },
  {
    question: "Can I customise my services and pricing?",
    answer:
      "Absolutely. Create services in your own words, set fixed prices, starting prices or hourly rates, or use any pricing unit you like. You can also add optional extras and choose where each service takes place.",
  },
  {
    question: "Does Rief take payments or charge commission?",
    answer:
      "No. Rief handles quoting, booking requests and job tracking. You arrange payments directly with your clients, and Rief doesn't take commission on individual jobs.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16">
      <Container>
        <SiteHeading
          title="Questions? We've got you covered."
          description="From setting up your services to getting jobs booked. Find answers to the most common questions about using Rief to run your business smoothly."
        />

        <Accordion type="single" collapsible className="border-t border-b">
          {FAQ_DATA.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="py-2"
            >
              <AccordionTrigger className="text-base font-medium hover:no-underline">
                {item.question}
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}

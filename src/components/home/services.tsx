import Container from "../shared/container";
import SectionHeading from "../shared/section-heading";

export const SERVICE_FLEXIBILITY = [
  {
    id: "fixed-price",
    title: "Fixed price",
    price: "£85",
  },
  {
    id: "starting-from",
    title: "Starting from",
    price: "From £65",
  },
  {
    id: "hourly-rate",
    title: "Hourly rate",
    price: "£40 / hour",
  },
  {
    id: "custom-unit",
    title: "Any unit you type",
    price: "£55 / session",
  },
];

export const SERVICE_LOCATIONS = [
  {
    id: "client-address",
    title: "At the client's address",
    description: "Address asked on request",
  },
  {
    id: "business-location",
    title: "At your studio or workshop",
    description: "Your address shown on quote",
  },
  {
    id: "online",
    title: "Online",
    description: "No address collected",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-sidebar">
      <Container>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <SectionHeading
              title="Price it your way"
              description="No rigid templates or industry dropdowns. Every service uses the pricing model that makes sense to your clients."
            />
            <div className="divide-y border-t border-b">
              {SERVICE_FLEXIBILITY.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-center gap-4 py-4"
                >
                  <h3 className="text-lg font-medium">{service.title}</h3>
                  <p className="text-end font-semibold text-xl">
                    {service.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              title="Work anywhere"
              description="Set the location per service. Rief only asks your client for their address when the job happens at their place."
            />
            <div className="divide-y border-t border-b">
              {SERVICE_LOCATIONS.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-center gap-4 py-4"
                >
                  <h3 className="text-lg font-medium">{service.title}</h3>
                  <p className="text-end text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

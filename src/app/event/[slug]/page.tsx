import H1 from "@/components/h1";
import { getEvent } from "@/lib/utils";
import { Metadata } from "next";
import Image from "next/image";

type Props = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEvent(params.slug);

  return {
    title: event.name,
  };
}

export default async function EventPage({ params }: Props) {
  const event = await getEvent(params.slug);

  return (
    <main>
      <section className="relative overflow-hidden flex justify-center items-center py-14 md:py-20">
        <Image
          className="object-cover z-0 blur-3xl"
          src={event.imageUrl}
          alt="Event Background Image"
          fill
          quality={50}
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
        />

        <div className="z-1 relative flex flex-col gap-6 lg:gap-x-16 lg:flex-row">
          <Image
            src={event.imageUrl}
            alt={event.name}
            width={300}
            height={201}
            className="rounded-xl border-2 border-white/50 object-cover m-auto"
          />

          <div className="flex flex-col items-center lg:items-start">
            <p className="text-white/75">
              {new Date(event.date).toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <H1 className="mb-2 mt-1 whitespace-nowrap lg:text-5xl">
              {event.name}
            </H1>
            <p className="whitespace-nowrap text-xl text-white/75">
              Organized by <span className="italic">{event.organizerName}</span>
            </p>

            <button className="bg-white/20 text-lg capitalize mt-5 lg:mt-auto w-[95vw] lg:w-full py-2 rounded-md border-white/10 border-2 bg-blur state-effect">
              Get Tickets
            </button>
          </div>
        </div>
      </section>
      <div className="text-center px-5 py-16 min-h-[75vh]">
        <EventSection details={event.description}>
          About this event
        </EventSection>
        <EventSection details={event.location}>Location</EventSection>
      </div>
    </main>
  );
}

function EventSection({
  details,
  children,
}: {
  details: string;
  children: string;
}) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl mb-8">{children}</h2>
      <p className="max-w-4xl mx-auto text-lg leading-8 text-white/75">
        {details}
      </p>
    </section>
  );
}

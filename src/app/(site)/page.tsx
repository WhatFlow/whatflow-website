// Server Component — the interactive sections live in components/landing.
import { stories } from "@/components/landing/hero-stories";
import { portrait, smallFrame } from "@/components/landing/portrait";
import { LandingPage } from "@/components/landing/LandingPage";
import { HOMEPAGE_FAQS } from "@/lib/marketing-faqs";
import { getFAQSchema, getHomePageSchema, getSoftwareApplicationSchema } from "@/lib/schema-org";

export default function HomePage() {
	return (
		<>
			{[stories[0].photo, stories[0].companion].flatMap(name => [
				<link key={name + "-small"} rel="preload" as="image" href={portrait(name, true)} media={smallFrame} fetchPriority="high" />,
				<link key={name} rel="preload" as="image" href={portrait(name)} media={`not all and ${smallFrame}`} fetchPriority="high" />,
			])}
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getSoftwareApplicationSchema()) }} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getFAQSchema(HOMEPAGE_FAQS)) }} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getHomePageSchema()) }} />
			<LandingPage />
		</>
	);
}

import { EmailCopyLink } from "@/components/EmailCopyLink";
import { HeroImagePreview } from "@/components/HeroImagePreview";
import { HeroSocialButtons } from "@/components/HeroSocialButtons";
import { OpenSourcePill } from "@/components/OpenSourcePill";
import {
  Link000,
  Link001,
  skiperUnderlineClass,
} from "@/components/ui/skiper-ui/skiper40";
import { about } from "@/data/about";
import { experiences } from "@/data/experience";
import { SITE_URL } from "@/data/site";
import { getRepoStars } from "@/lib/github";
import { cn } from "@/lib/utils";

export const Hero = async () => {
  const company = experiences[0]?.company;
  const starCounts = await getRepoStars(
    about.social.github,
    about.openSourceRepos,
  );
  const chatGptPrompt = `Tell me about ${about.name}, the ${about.role.toLowerCase()} behind ${SITE_URL}. Read ${SITE_URL}/llms.txt first.`;
  const chatGptHref = `https://chatgpt.com/?q=${encodeURIComponent(chatGptPrompt)}`;

  return (
    <section id="hero-section" className="pt-10 pb-8 sm:pt-14">
      <div className="space-y-6 text-base leading-[1.75] font-normal text-muted-foreground sm:text-lg sm:leading-[1.75]">
        <div className="flex flex-wrap items-center gap-2 pb-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="relative flex size-1.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--status-open)] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-1.5 rounded-full bg-[var(--status-open)]" />
            </span>
            Currently open to work
          </span>
        </div>

        <div>
          Hi, I&apos;m{" "}
          <HeroImagePreview
            label={about.name}
            thumbnailSrc="/avatar.webp"
            previewSrc="/avatar.webp"
            previewAlt={about.name}
            thumbnailClassName="rounded-[5px]"
            previewClassName="w-40 sm:w-44"
            previewImageClassName="aspect-square"
            triggerClassName={skiperUnderlineClass}
          />
          , a{" "}
          <strong
            className={cn(
              "inline-block font-semibold text-foreground",
              skiperUnderlineClass,
            )}
          >
            {about.role}
          </strong>{" "}
          in{" "}
          <HeroImagePreview
            label={about.location}
            thumbnailSrc="/kolkata-riverfront-in-colour.webp"
            previewSrc="/kolkata-waterfront-vintage-travel-stamp.webp"
            previewAlt="Kolkata vintage travel stamp"
            previewWidth={360}
            previewHeight={480}
            thumbnailClassName="rounded-[30%]"
            previewClassName="w-44 sm:w-48"
            triggerClassName={skiperUnderlineClass}
          />
          . Formerly at{" "}
          <Link001
            href={company?.website ?? "/#experience-section"}
            className="inline-flex items-center font-semibold text-foreground"
          >
            Wiseboxs Softworks
          </Link001>
          . Building{" "}
          <Link000
            href="/projects"
            showArrow
            className="inline-flex items-center font-semibold text-foreground"
          >
            Crewbase
          </Link000>
          , a team access management app, and open sourcing{" "}
          <OpenSourcePill
            repos={about.openSourceRepos}
            githubBaseUrl={about.social.github}
            starCounts={starCounts}
          />
        </div>

        <p>
          Email me at <EmailCopyLink email={about.social.email} />, or ask{" "}
          <Link001
            href={chatGptHref}
            className="inline-flex items-center font-semibold text-foreground"
          >
            ChatGPT
          </Link001>{" "}
          about me.
        </p>

        <HeroSocialButtons
          resumeUrl={about.resume}
          twitterUrl={about.social.twitter}
          linkedinUrl={about.social.linkedin}
          githubUrl={about.social.github}
        />
      </div>
    </section>
  );
};

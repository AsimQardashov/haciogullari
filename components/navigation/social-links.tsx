import { Facebook, Globe2, Instagram } from "lucide-react";
import { socialItems, type SocialContent } from "@/lib/home";
import { cn } from "@/lib/utils";

type SocialLinksProps = Readonly<{
  className?: string;
}>;

const socialIcons: Record<SocialContent["id"], typeof Instagram> = {
  instagram: Instagram,
  facebook: Facebook,
  website: Globe2,
};

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socialItems.map((item) => {
        const Icon = socialIcons[item.id];
        const className =
          "flex size-11 items-center justify-center rounded-button border border-border text-foreground transition duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

        return (
          <a aria-label={item.label} className={className} href={item.href} key={item.id} rel="noreferrer" target="_blank">
            <Icon aria-hidden="true" size={19} strokeWidth={1.6} />
          </a>
        );
      })}
    </div>
  );
}